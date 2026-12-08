/* Reproductor de videos propios de CrissSpace */

function VideoPlayer({ src, poster }) {
    return (
        <div className="flex w-full justify-center">
            <video
                src={src}
                poster={poster}
                controls
                playsInline
                preload="metadata"
                className="block max-h-[600px] max-w-full bg-black object-contain"
            />
        </div>
    );
}

export default VideoPlayer;