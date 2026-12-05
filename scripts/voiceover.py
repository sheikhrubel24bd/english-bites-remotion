import asyncio, json, os, subprocess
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
    os.makedirs("public/audio", exist_ok=True)
    scenes=[]
    cursor=2.0
    for i,(en,bn) in enumerate(LINES,1):
        pair=[]
        for lang,text,voice,rate in [
            ("en",en,"en-US-GuyNeural","-4%"),
            ("bn",bn,"bn-BD-PradeepNeural","-7%"),
        ]:
            path=f"public/audio/{i:02d}-{lang}.mp3"
            await edge_tts.Communicate(text,voice,rate=rate).save(path)
            duration=float(subprocess.check_output([
                "ffprobe","-v","error","-show_entries","format=duration",
                "-of","default=noprint_wrappers=1:nokey=1",path],text=True).strip())
            pair.append({"src":f"{i:02d}-{lang}.mp3","duration":duration,"start":cursor})
            cursor += duration + (0.32 if lang=="en" else 0.75)
        scenes.append({"english":en,"bengali":bn,"audio":pair,"start":scenes[-1]["audio"][0]["start"] if scenes else 2.0,"end":cursor})
    payload={"scenes":scenes,"durationSeconds":cursor+3}
    with open("src/voiceTiming.json","w",encoding="utf-8") as f:
        json.dump(payload,f,ensure_ascii=False,indent=2)
    print("Generated voice timing:",payload["durationSeconds"],"seconds")
if __name__=="__main__": asyncio.run(main())
