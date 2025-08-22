import ShimmerImage from "./ShimmerImage";

interface Photo {
  url: string;
}

export default async function RandomPhotos() {
  const urls = [
    "https://picsum.photos/1800/1368?random=1",
    "https://picsum.photos/1000/660?random=2",
    "https://picsum.photos/1000/660?random=3",
  ];

  // Using Promise.all to fetch images
  const photos: Photo[] = await Promise.all(
    urls.map(async (url) => {
      const res = await fetch(url, { next: { revalidate: 0 } }); // Disable caching
      return { url: res.url };
    })
  );

  return (
    <div className="flex flex-col px-2 md:px-0">
      <h2 className="text-4xl md:text-5xl font-bold mb-6 text-center text-gray-100">
        Random Photos
      </h2>
      <div className="flex gap-3 md:gap-6 flex-col md:flex-row">
        {/* Main left image */}
        <div className="w-[100%] md:flex-1 relative h-[470px] md:h-[684px]">
          <ShimmerImage src={photos[0].url} alt="Photo 1" />
        </div>

        {/* Right column (two small images) */}
        <div className="flex flex-col gap-3 md:gap-6 w-[100%] md:w-[50%]">
          {[1, 2].map((i) => (
            <div key={i} className="relative h-[220px] md:h-[330px]">
              <ShimmerImage src={photos[i].url} alt={`Photo ${i + 1}`} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
