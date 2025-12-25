import { useState } from "react";
import { EmotionButton } from "@/components/ui/EmotionButton";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

const emotions = [
  { id: "stressed", icon: "😰", label: "Stressed" },
  { id: "joyful", icon: "😊", label: "Joyful" },
  { id: "sad", icon: "😢", label: "Sad" },
  { id: "burned-out", icon: "😵", label: "Burned Out" },
  { id: "excited", icon: "🤩", label: "Excited" },
  { id: "peaceful", icon: "😌", label: "Peaceful" },
  { id: "adventurous", icon: "🏔️", label: "Adventurous" },
  { id: "reflective", icon: "🤔", label: "Reflective" },
];

export const EmotionSelector = () => {
  const [selectedEmotions, setSelectedEmotions] = useState<string[]>([]);
  const [additionalInfo, setAdditionalInfo] = useState("");

  const toggleEmotion = (id: string) => {
    setSelectedEmotions((prev) =>
      prev.includes(id) ? prev.filter((e) => e !== id) : [...prev, id]
    );
  };

  return (
    <section className="bg-background py-24">
      <div className="container">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-4xl font-bold">
            How Are You <span className="text-gradient-cyan">Feeling?</span>
          </h2>
          <p className="text-muted-foreground">
            Share your emotional state and let our AI find the perfect destination to match your needs.
          </p>
        </div>

        <div className="mx-auto max-w-3xl rounded-2xl border border-border bg-card p-8">
          <h3 className="mb-6 text-lg font-semibold">Select Your Current Emotions</h3>

          <div className="mb-8 grid grid-cols-2 gap-4 md:grid-cols-4">
            {emotions.map((emotion) => (
              <EmotionButton
                key={emotion.id}
                icon={emotion.icon}
                label={emotion.label}
                isSelected={selectedEmotions.includes(emotion.id)}
                onClick={() => toggleEmotion(emotion.id)}
              />
            ))}
          </div>

          <div className="mb-6">
            <h3 className="mb-3 text-lg font-semibold">Tell Us More</h3>
            <Textarea
              value={additionalInfo}
              onChange={(e) => setAdditionalInfo(e.target.value)}
              placeholder="Describe how you're feeling and what kind of experience you're looking for... (e.g., 'I'm feeling overwhelmed at work and need a peaceful place to disconnect and recharge')"
              className="min-h-[120px]"
            />
          </div>

          <Button className="w-full bg-gradient-to-r from-coral to-orange-500 hover:from-coral/90 hover:to-orange-500/90">
            Next: What Change Do You Need?
          </Button>
        </div>
      </div>
    </section>
  );
};
