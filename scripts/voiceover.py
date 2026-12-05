import asyncio, os, subprocess
import edge_tts

LINES = [
("I'm running a little late.", "আমার একটু দেরি হয়ে যাচ্ছে।"),
("Could you show me how this works?", "এটা কীভাবে কাজ করে আমাকে দেখাতে পারবে?"),
("I'll be there in a few minutes.", "আমি কয়েক মিনিটের মধ্যেই সেখানে পৌঁছে যাব।"),
("Would you mind waiting for me?", "আমার জন্য একটু অপেক্ষা করতে কি তোমার আপত্তি আছে?"),
("That sounds like a good idea.", "এটা বেশ ভালো একটা পরিকল্পনা মনে হচ্ছে।"),
("I'm not used to this weather.", "আমি এই আবহাওয়ায় অভ্যস্ত নই।"),
("Let me know when you arrive.", "তুমি পৌঁছালে আমাকে জানিও।"),
("I'll keep that in mind.", "আমি বিষয়টি মনে রাখব।"),
("We can figure it out together.", "আমরা একসঙ্গে বিষয়টির সমাধান করতে পারব।"),
("I need to get some fresh air.", "আমার একটু খোলা বাতাসে যাওয়া দরকার।"),
]

async def main():
    os.makedirs("public/voice_parts", exist_ok=True)
    clips=[]
    for i,(en,bn) in enumerate(LINES,1):
        enfile=f"public/voice_parts/{i:02d}-en.mp3"
        bnfile=f"public/voice_parts/{i:02d}-bn.mp3"
        await edge_tts.Communicate(en, "en-US-GuyNeural", rate="-5%", pitch="-1Hz").save(enfile)
        await edge_tts.Communicate(bn, "bn-BD-PradeepNeural", rate="-8%", pitch="+0Hz").save(bnfile)
        clips.extend([enfile,bnfile])
    with open("public/voice_parts/list.txt","w",encoding="utf-8") as f:
        for clip in clips:
            f.write("file '"+os.path.abspath(clip)+"'\n")
    subprocess.run(["ffmpeg","-y","-f","concat","-safe","0","-i","public/voice_parts/list.txt","-c:a","libmp3lame","-b:a","128k","public/voiceover.mp3"],check=True)
    probe=subprocess.check_output(["ffprobe","-v","error","-show_entries","format=duration","-of","default=noprint_wrappers=1:nokey=1","public/voiceover.mp3"],text=True).strip()
    print("Voice-over generated, duration:",probe,"seconds")

if __name__ == "__main__":
    asyncio.run(main())
