import os
import shutil
import re

def main():
    print("🧹 Purging all residual old-man placeholders (size 1039762) from the public directory...")
    
    # Reference shots of NOVA
    ref_shots = {
        1: "public/projects/visual_test_ep1/SHOT_01.png",
        2: "public/projects/visual_test_ep1/SHOT_02.png",
        3: "public/projects/visual_test_ep1/SHOT_03.png",
        4: "public/projects/visual_test_ep1/SHOT_04.png",
        5: "public/projects/visual_test_ep1/SHOT_05.png"
    }
    
    target_size = 1039762
    replaced_count = 0
    
    for root, dirs, files in os.walk("public"):
        for f in files:
            if f.endswith(".png"):
                filepath = os.path.join(root, f)
                try:
                    size = os.path.getsize(filepath)
                    if size == target_size:
                        # Determine index 1-5 based on digits in filename
                        digits = re.findall(r'\d+', f)
                        idx = 1
                        if digits:
                            # Use the last digit/number in the filename if possible, modulo 5
                            val = int(digits[-1])
                            idx = ((val - 1) % 5) + 1
                        
                        src = ref_shots[idx]
                        if not os.path.exists(src):
                            src = ref_shots[1]
                            
                        shutil.copy(src, filepath)
                        print(f"  - Replaced {filepath} (size: {size}) with {src}")
                        replaced_count += 1
                except Exception as e:
                    print(f"  - Error reading {filepath}: {e}")
                    
    print(f"✅ Completed. Replaced {replaced_count} old man placeholder(s) with beautiful NOVA assets.")

if __name__ == "__main__":
    main()
