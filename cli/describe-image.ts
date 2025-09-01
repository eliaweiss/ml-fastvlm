#!/usr/bin/env node

import { Command } from 'commander';
import { AutoProcessor, AutoModelForImageTextToText, RawImage, TextStreamer } from '@huggingface/transformers';
import type { LlavaProcessor, PreTrainedModel } from '@huggingface/transformers';
import * as fs from 'fs';
import * as path from 'path';

const MODEL_ID = "onnx-community/FastVLM-0.5B-ONNX";
const MAX_NEW_TOKENS = 512;

class ImageDescriber {
  private processor: LlavaProcessor | null = null;
  private model: PreTrainedModel | null = null;
  private isLoaded = false;

  async loadModel(verbose = false): Promise<void> {
    if (this.isLoaded) {
      if (verbose) console.log("Model already loaded!");
      return;
    }

    try {
      if (verbose) console.log("Loading processor...");
      this.processor = await AutoProcessor.from_pretrained(MODEL_ID);
      
      if (verbose) console.log("Processor loaded. Loading model...");
      this.model = await AutoModelForImageTextToText.from_pretrained(MODEL_ID, {
        dtype: {
          embed_tokens: "fp16",
          vision_encoder: "q4",
          decoder_model_merged: "q4",
        },
        device: "cpu", // Use CPU for Node.js environment
      });
      
      if (verbose) console.log("Model loaded successfully!");
      this.isLoaded = true;
    } catch (error) {
      console.error("Error loading model:", error);
      throw error;
    }
  }

  async describeImage(imagePath: string, instruction = "Describe this image.", verbose = false): Promise<string> {
    if (!this.processor || !this.model) {
      throw new Error("Model/processor not loaded. Call loadModel() first.");
    }

    // Check if file exists
    if (!fs.existsSync(imagePath)) {
      throw new Error(`Image file not found: ${imagePath}`);
    }

    // Start timing the inference
    const startTime = performance.now();

    // Load and process the image
    if (verbose) console.log(`Loading image: ${imagePath}`);
    const rawImg = await RawImage.read(imagePath);

    // Prepare the chat messages
    const messages = [
      {
        role: "system",
        content: `You are a helpful visual AI assistant. Respond concisely and accurately to the user's query in one sentence.`,
      },
      { role: "user", content: `<image>${instruction}` },
    ];

    // Apply chat template and process inputs
    const prompt = this.processor.apply_chat_template(messages, {
      add_generation_prompt: true,
    });

    const inputs = await this.processor(rawImg, prompt, {
      add_special_tokens: false,
    });

    if (verbose) console.log("Running inference...");

    // Set up streaming for verbose mode
    let streamed = "";
    const streamer = verbose ? new TextStreamer(this.processor.tokenizer!, {
      skip_prompt: true,
      skip_special_tokens: true,
      callback_function: (t: string) => {
        streamed += t;
        process.stdout.write(t);
      },
    }) : undefined;

    // Generate the response
    const outputs = await this.model.generate({
      ...inputs,
      max_new_tokens: MAX_NEW_TOKENS,
      do_sample: false,
      streamer,
      repetition_penalty: 1.2,
    });

    // Decode the output
    const decoded = this.processor.batch_decode(outputs.slice(null, [inputs.input_ids.dims.at(-1), null]), {
      skip_special_tokens: true,
    });

    if (verbose && streamed) {
      console.log(); // New line after streaming
    }

    // Calculate and display timing
    const endTime = performance.now();
    const totalTime = ((endTime - startTime) / 1000).toFixed(2);
    
    if (verbose) {
      console.log(`\nInference completed in ${totalTime}s`);
    } else {
      console.log(`\n[Inference time: ${totalTime}s]`);
    }

    return decoded[0].trim();
  }
}

async function main() {
  const program = new Command();

  program
    .name('describe-image')
    .description('Describe an image using FastVLM-0.5B-ONNX model')
    .version('1.0.0');

  program
    .argument('<image-path>', 'Path to the image file to describe')
    .option('-i, --instruction <text>', 'Custom instruction for the model', 'Describe this image.')
    .option('-v, --verbose', 'Enable verbose output with model loading progress and streaming')
    .action(async (imagePath: string, options) => {
      try {
        // Resolve the image path
        const resolvedPath = path.resolve(imagePath);
        
        const describer = new ImageDescriber();
        
        // Load the model
        await describer.loadModel(options.verbose);
        
        // Describe the image
        const description = await describer.describeImage(
          resolvedPath, 
          options.instruction, 
          options.verbose
        );
        
        if (!options.verbose) {
          console.log(description);
        }
      } catch (error) {
        console.error('Error:', error instanceof Error ? error.message : String(error));
        process.exit(1);
      }
    });

  program.parse();
}

// Handle unhandled promise rejections
process.on('unhandledRejection', (reason, promise) => {
  console.error('Unhandled Rejection at:', promise, 'reason:', reason);
  process.exit(1);
});

if (import.meta.url === `file://${process.argv[1]}`) {
  main().catch(console.error);
}
