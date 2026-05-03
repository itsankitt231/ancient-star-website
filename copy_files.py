import shutil
import os

source = '/Users/ankitkumar/.gemini/antigravity/scratch/ancient-star-astrology'
dest = '/Users/ankitkumar/Downloads/ancient-star-astrology_separated'

if os.path.exists(dest):
    shutil.rmtree(dest)

shutil.copytree(source, dest)
print(f"Successfully copied to {dest}")
