import sys
from PIL import Image

def process_logo(img_path, dest_dir):
    try:
        img = Image.open(img_path)
        # Assuming the top right is a square at (1024-341, 0) to (1024, 341)
        w, h = img.size
        print(f"Original size: {w}x{h}")
        
        # We want a 341x341 square from the top right
        box = (w - int(h/2), 0, w, int(h/2))
        
        # Let's see if 341 is exactly h/2 for a 682 height image
        cropped = img.crop(box)
        
        # Save high res 512x512
        logo512 = cropped.resize((512, 512), Image.Resampling.LANCZOS)
        logo512.save(f"{dest_dir}/logo512.png")
        
        # Save 192x192
        logo192 = cropped.resize((192, 192), Image.Resampling.LANCZOS)
        logo192.save(f"{dest_dir}/logo192.png")
        
        # Save general app logo.png
        logo = cropped.resize((256, 256), Image.Resampling.LANCZOS)
        logo.save(f"{dest_dir}/logo.png")
        
        # Favicon 32x32
        favicon = cropped.resize((32, 32), Image.Resampling.LANCZOS)
        favicon.save(f"{dest_dir}/favicon.ico")
        
        print("Success")
    except Exception as e:
        print("Error:", e)

if __name__ == "__main__":
    process_logo(sys.argv[1], sys.argv[2])
