# FastVLM WebGPU

Real-time video captioning and image description powered by FastVLM-0.5B-ONNX running on WebGPU.

## Features

- **Web Application**: Real-time video captioning with webcam support
- **CLI Tool**: Command-line image description tool
- **WebGPU Acceleration**: Hardware-accelerated inference in the browser and Node.js
- **Streaming Output**: Real-time text generation with streaming support

## Quick Start

### Web Application

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
npm run serve
```

### CLI Tool

```bash
# Install dependencies
npm install

# Describe an image
npm run cli path/to/your/image.jpg

# With custom instruction
npm run cli path/to/your/image.jpg -- -i "What objects are in this image?"

# With verbose output
npm run cli path/to/your/image.jpg -- -v
```

example:
```bash
$ npm run cli images/1.png

> fastvlm-webgpu@0.0.0 cli
> node cli/describe-image.mjs images/1.png

The image is a screenshot of a social media application interface featuring a woman with long hair smiling at the camera, wearing a yellow tank top. The background appears blurred, focusing attention on her face. On the right side of the screen, there are three icons: "Social," "Bio," and "Share." Below these icons, there are two buttons labeled "Photo" and "Profile Photo." At the bottom left corner, the word "Hello" is displayed prominently. The overall design suggests that this is an Instagram profile page.

```

## CLI Documentation

See [cli/README.md](cli/README.md) for detailed CLI usage instructions.

## Model Information

This project uses the `onnx-community/FastVLM-0.5B-ONNX` model:
- **Architecture**: Vision-Language Model optimized for ONNX
- **Precision**: FP16 embeddings, Q4 quantized vision encoder and decoder
- **Device**: WebGPU for hardware acceleration
- **Max tokens**: 512 tokens per response

## Requirements

- Node.js 18+ (for WebGPU support)
- WebGPU-compatible browser or environment
- Internet connection for initial model download

## Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Lint code
npm run lint

# Format code
npm run format
```

## Hugging Face Spaces

This project is configured for deployment on Hugging Face Spaces:

```yaml
title: FastVLM WebGPU
emoji: 🍎
colorFrom: blue
colorTo: green
sdk: static
pinned: false
app_build_command: npm run build
app_file: dist/index.html
short_description: Real-time video captioning powered by FastVLM
```