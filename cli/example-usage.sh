#!/bin/bash

# Example usage script for the FastVLM CLI tool
# This demonstrates various ways to use the image description CLI

echo "FastVLM CLI Tool - Example Usage"
echo "================================="
echo ""

echo "First, make sure dependencies are installed:"
echo "npm install"
echo ""

echo "Basic usage examples:"
echo ""

echo "1. Describe an image with default instruction:"
echo "   npm run cli path/to/image.jpg"
echo ""

echo "2. Custom instruction:"
echo "   npm run cli path/to/image.jpg -- -i \"What objects can you see in this image?\""
echo ""

echo "3. Verbose mode (shows model loading progress and streaming):"
echo "   npm run cli path/to/image.jpg -- -v"
echo ""

echo "4. Custom instruction with verbose output:"
echo "   npm run cli path/to/image.jpg -- -i \"Describe the colors and mood\" -v"
echo ""

echo "5. Direct usage without npm script:"
echo "   node cli/describe-image.mjs path/to/image.jpg"
echo ""

echo "6. Using TypeScript version (requires ts-node):"
echo "   npm run cli:ts path/to/image.jpg"
echo ""

echo "Example questions you can ask:"
echo "- \"What is the main subject of this image?\""
echo "- \"What colors are prominent in this image?\""
echo "- \"What is the setting or location?\""
echo "- \"What emotions or mood does this image convey?\""
echo "- \"What objects or items can you identify?\""
echo "- \"Describe the composition and layout.\""
echo ""

echo "Supported image formats: JPEG, PNG, GIF, BMP, WebP"
echo ""
echo "Note: The model will be downloaded automatically on first use."
echo "This requires an internet connection and WebGPU-compatible environment."

