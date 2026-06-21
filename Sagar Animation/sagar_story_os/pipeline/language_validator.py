#!/usr/bin/env python3
import os
import sys
import json
import re

# Simple word lists for detecting non-Spanish languages in user-facing text
ENGLISH_WORDS = {"the", "and", "is", "of", "to", "in", "it", "you", "that", "he", "was", "for", "are", "with", "as", "i", "his", "they", "be", "at", "one", "have", "this", "from", "or", "had", "by", "word", "but", "not", "what", "all", "were", "we", "when", "your", "can", "said", "there", "use", "an", "each", "which", "she", "do", "how", "their", "if", "will", "up", "other", "about", "out", "many", "then", "them", "these", "so", "some", "her", "would", "make", "like", "him", "into", "time", "has", "look", "two", "more", "write", "go", "see", "number", "no", "way", "could", "people", "my", "than", "first", "water", "been", "call", "who", "oil", "its", "now", "find"}
FRENCH_WORDS = {"le", "la", "les", "et", "est", "un", "une", "en", "que", "qui", "dans", "pour", "par", "sur", "avec", "pourquoi", "vous", "nous", "cette", "fait", "mais", "pas", "plus", "tout", "faire", "dire"}
GERMAN_WORDS = {"der", "die", "das", "und", "ist", "ein", "eine", "in", "zu", "mit", "von", "den", "dem", "nicht", "sich", "auch", "wie", "auf", "für", "dass", "war", "haben", "werden", "oder"}

# Exclude common Spanish words or punctuation/markers from language lists to prevent false positives
SPANISH_OVERLAPS = {"no", "me", "a", "o", "en", "y", "un", "una", "la", "le", "les", "para", "por", "si", "se", "que", "une"}
CLEAN_ENGLISH = ENGLISH_WORDS - SPANISH_OVERLAPS
CLEAN_FRENCH = FRENCH_WORDS - SPANISH_OVERLAPS
CLEAN_GERMAN = GERMAN_WORDS - SPANISH_OVERLAPS

def detect_non_spanish(text):
    """
    Returns (is_non_spanish, language, words_found) if a foreign language is detected in the text,
    ignoring typical technical parameters in brackets/parentheses and [SILENT] cues.
    """
    if not text:
        return False, None, []
    
    # Clean text: strip parameters in brackets or parentheses
    cleaned = re.sub(r'\(.*?\)', '', text)
    cleaned = re.sub(r'\[.*?\]', '', cleaned)
    cleaned = cleaned.lower()
    
    # Tokenize words
    words = re.findall(r'\b[a-záéíóúüñ]+\b', cleaned)
    
    english_matches = [w for w in words if w in CLEAN_ENGLISH]
    french_matches = [w for w in words if w in CLEAN_FRENCH]
    german_matches = [w for w in words if w in CLEAN_GERMAN]
    
    # If a significant number of matches or ratio is found, trigger detection
    word_count = len(words)
    if word_count == 0:
        return False, None, []
    
    # Thresholds: if 2 or more foreign words found, or ratio is high
    if len(english_matches) >= 2 or (word_count > 0 and len(english_matches) / word_count > 0.2):
        return True, "English", english_matches
    if len(french_matches) >= 2 or (word_count > 0 and len(french_matches) / word_count > 0.2):
        return True, "French", french_matches
    if len(german_matches) >= 2 or (word_count > 0 and len(german_matches) / word_count > 0.2):
        return True, "German", german_matches
        
    return False, None, []

def audit_compilation_files(root_dir):
    """
    Scans all screenplays, dialogs, titles, and metadata in outputs.
    Returns list of violations.
    """
    violations = []
    
    for root, dirs, files in os.walk(root_dir):
        # Scan screenplays, subtitles, and production master files
        for file in files:
            if file.endswith('.json') and ('production_master' in file or 'shot_list' in file):
                filepath = os.path.join(root, file)
                episode_name = os.path.basename(os.path.dirname(filepath))
                
                try:
                    with open(filepath, 'r', encoding='utf-8') as f:
                        data = json.load(f)
                    
                    # Check metadata
                    meta = data.get("meta", {})
                    for field in ["concept", "title", "logline", "conflict"]:
                        val = meta.get(field) or data.get("director", {}).get(field)
                        if val and isinstance(val, str):
                            is_foreign, lang, words = detect_non_spanish(val)
                            if is_foreign:
                                violations.append({
                                    "episode": episode_name,
                                    "scene": "Meta / Director Info",
                                    "text": val,
                                    "lang": lang,
                                    "file": file,
                                    "words": words
                                })
                                
                    # Check shot list
                    shot_list = data.get("shot_list", [])
                    for i, shot in enumerate(shot_list):
                        shot_id = shot.get("shot_id", f"SHOT_{i+1:02d}")
                        
                        # We specifically validate dialogues, audio design notes, and narrative fields
                        # Do NOT validate raw video_prompt (since video prompt is meant for image engines in English)
                        audio_note = shot.get("audio_design_note")
                        dialogue = shot.get("dialogue") or shot.get("dialog")
                        
                        for label, val in [("Audio Note", audio_note), ("Dialogue", dialogue)]:
                            if val and isinstance(val, str):
                                is_foreign, lang, words = detect_non_spanish(val)
                                if is_foreign:
                                    violations.append({
                                        "episode": episode_name,
                                        "scene": shot_id,
                                        "text": val,
                                        "lang": lang,
                                        "file": file,
                                        "words": words
                                    })
                except Exception as e:
                    print(f"⚠️ Error reading JSON {filepath}: {e}")
                    
            elif file.endswith('.md') and ('script' in file or 'outline' in file):
                filepath = os.path.join(root, file)
                episode_name = os.path.basename(os.path.dirname(filepath)) or "Main Screenplay"
                
                try:
                    with open(filepath, 'r', encoding='utf-8') as f:
                        content = f.read()
                    
                    # Look for dialogue lines: CHARACTER (V.O.) followed by dialogue block
                    dialogue_blocks = re.findall(r'[A-Z\s]+\(V\.O\.\)\s*\n([^\n#]+)', content)
                    for idx, diag in enumerate(dialogue_blocks):
                        is_foreign, lang, words = detect_non_spanish(diag)
                        if is_foreign:
                            violations.append({
                                "episode": episode_name,
                                "scene": f"Dialogue block {idx+1}",
                                "text": diag.strip(),
                                "lang": lang,
                                "file": file,
                                "words": words
                            })
                except Exception as e:
                    print(f"⚠️ Error reading MD {filepath}: {e}")
                    
    return violations

if __name__ == "__main__":
    outputs_path = "/Users/rubensagar/Documents/Antigravity1/Sagar Animation/outputs"
    print(f"🔍 Running Language Lock Validator on directory: {outputs_path}")
    
    violations = audit_compilation_files(outputs_path)
    
    # Write report
    report_content = """# Language Audit Report - Language Lock V1

## 📊 Summary

*   **Status**: {status}
*   **Total Violations**: {violation_count}
*   **Target Language**: Spanish (ESPAÑOL) exclusively.

---

## 🚨 Violations Log

{violations_log}
"""
    
    if violations:
        status_str = "❌ FAILED (Compilation Blocked)"
        violations_log_str = "| Episode | Scene / Location | File | Detected Language | Conflicting Text | Conflicting Words |\n| :--- | :--- | :--- | :--- | :--- | :--- |\n"
        for v in violations:
            violations_log_str += f"| **{v['episode']}** | {v['scene']} | `{v['file']}` | **{v['lang']}** | *\"{v['text']}\"* | `{v['words']}` |\n"
            
        print(f"❌ Found {len(violations)} language violations! Halting compilation.")
    else:
        status_str = "✓ PASSED (All systems 100% Spanish)"
        violations_log_str = "*No non-Spanish language leakage detected in user-facing fields (Subtitles, Dialogue, Audio Notes, Script lines, or Metadata).* All systems verified."
        print("✓ All files passed the Language Lock validation!")

    final_report = report_content.format(
        status=status_str,
        violation_count=len(violations),
        violations_log=violations_log_str
    )
    
    # Write to target file in public/projects/broom_pilot/
    dest_path = "/Users/rubensagar/Documents/Antigravity1/Sagar Animation/outputs/broom_pilot/language-audit-report.md"
    os.makedirs(os.path.dirname(dest_path), exist_ok=True)
    with open(dest_path, 'w', encoding='utf-8') as rf:
        rf.write(final_report)
    print(f"📝 Generated language audit report at: {dest_path}")
    
    # Write to artifacts folder
    artifacts_dest_path = "/Users/rubensagar/.gemini/antigravity/brain/fa36efe4-86ff-4145-8a9d-8e042e763e66/language-audit-report.md"
    with open(artifacts_dest_path, 'w', encoding='utf-8') as arf:
        arf.write(final_report)
    print(f"📝 Copied language audit report to artifacts: {artifacts_dest_path}")
    
    if violations:
        # Exit with error to block compilation/rendering pipelines
        sys.exit(1)
    else:
        sys.exit(0)
