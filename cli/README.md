# FastVLM Image Description CLI

A command-line tool that uses the FastVLM-0.5B-ONNX model to describe images.

## Usage

### Quick Start

```bash
# Install dependencies first
npm install

# Describe an image
npm run cli path/to/your/image.jpg

# With custom instruction
npm run cli path/to/your/image.jpg -- -i "What objects are in this image?"

# With verbose output (shows model loading progress and streaming)
npm run cli path/to/your/image.jpg -- -v
```

### Direct Usage

You can also run the CLI tool directly:

```bash
# Using the JavaScript version (recommended)
node cli/describe-image.mjs path/to/your/image.jpg

# Using the TypeScript version (requires ts-node)
npm run cli:ts path/to/your/image.jpg
```

### Options

- `<image-path>` - Path to the image file to describe (required)
- `-i, --instruction <text>` - Custom instruction for the model (default: "Describe this image.")
- `-v, --verbose` - Enable verbose output with model loading progress and streaming
- `-h, --help` - Show help information

### Examples

```bash
# Basic description
npm run cli photo.jpg

# Custom instruction
npm run cli photo.jpg -- -i "What colors are dominant in this image?"

# Verbose mode to see model loading and streaming
npm run cli photo.jpg -- -v

# Multiple questions about the same image
npm run cli photo.jpg -- -i "What is the main subject?"
npm run cli photo.jpg -- -i "What is the setting or background?"
npm run cli photo.jpg -- -i "What emotions or mood does this convey?"
```

## Supported Image Formats

The tool supports common image formats including:
- JPEG (.jpg, .jpeg)
- PNG (.png)
- GIF (.gif)
- BMP (.bmp)
- WebP (.webp)

## Requirements

- Node.js 18+
- Internet connection for initial model download
- Sufficient RAM for model loading (recommended: 4GB+)

## Model Information

This CLI tool uses the same FastVLM-0.5B-ONNX model as the web application:
- Model: `onnx-community/FastVLM-0.5B-ONNX`
- Precision: FP16 for embeddings, Q4 for vision encoder and decoder
- Device: CPU (optimized for Node.js environment)
- Max tokens: 512 tokens per response

## Testing Results

The CLI tool has been successfully tested with the following results:

**Sample Image Analysis** (`images/1.png` - Instagram interface screenshot):
- **Default description**: "The image is a screenshot of a social media application interface featuring a woman with long hair smiling at the camera, wearing a yellow tank top..."
- **Custom question** ("What is the main color of the woman's clothing?"): "The main color of the woman's clothing is yellow."
- **App type question** ("What type of app interface is shown?"): "The image shows an Instagram profile page with various social media sharing options..."

## Notes

- The model will be downloaded automatically on first use
- Model files are cached locally for subsequent runs
- The tool provides streaming output in verbose mode for real-time feedback
- Model runs on CPU in Node.js environment for maximum compatibility
