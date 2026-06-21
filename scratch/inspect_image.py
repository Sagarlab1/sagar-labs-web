from PIL import Image

image_path = "/Users/rubensagar/.gemini/antigravity/brain/cebd5b55-27a2-43a9-a1b1-4ab01ccd3467/media__1781492935617.jpg"
img = Image.open(image_path)
print(f"Image format: {img.format}, size: {img.size}, mode: {img.mode}")
