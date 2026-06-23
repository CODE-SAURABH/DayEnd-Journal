import sys
from PIL import Image

def process_new_logo(img_path, dest_dir):
    try:
        img = Image.open(img_path)
        
        # Save high res 512x512
        logo512 = img.resize((512, 512), Image.Resampling.LANCZOS)
        logo512.save(f"{dest_dir}/logo512.png")
        
        # Save 192x192
        logo192 = img.resize((192, 192), Image.Resampling.LANCZOS)
        logo192.save(f"{dest_dir}/logo192.png")
        
        # Save general app logo.png
        logo = img.resize((256, 256), Image.Resampling.LANCZOS)
        logo.save(f"{dest_dir}/logo.png")
        
        # Favicon 32x32
        favicon = img.resize((32, 32), Image.Resampling.LANCZOS)
        favicon.save(f"{dest_dir}/favicon.ico")
        
        print("Success processing new logo")
    except Exception as e:
        print("Error:", e)

if __name__ == "__main__":
    process_new_logo(sys.argv[1], sys.argv[2])
