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