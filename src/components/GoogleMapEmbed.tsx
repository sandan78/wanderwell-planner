interface GoogleMapEmbedProps {
  region: string;
  embedUrl: string;
  searchBounds?: { lat: number; lng: number; radius: number };
}

export const GoogleMapEmbed = ({ region, embedUrl }: GoogleMapEmbedProps) => {
  return (
    <div className="relative w-full h-[400px] rounded-xl overflow-hidden">
      <iframe
        src={embedUrl}
        width="100%"
        height="100%"
        style={{ border: 0 }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        title={`${region} Map`}
        className="rounded-xl"
      />
    </div>
  );
};
