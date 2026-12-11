import useScrollReveal from '../hooks/useScrollReveal.js';
import '../styles/video.css';

const videoUrl = `${import.meta.env.BASE_URL}musubi_suisse_portrait_v4.mp4`;

function VideoSection() {
    const { elementRef, isVisible } = useScrollReveal();

    return (
        <section
            id="video"
            ref={elementRef}
            className={`video-section scroll-reveal ${isVisible ? 'visible' : ''}`}
            aria-labelledby="video-title"
        >
            <div className="container">
                <h2 id="video-title">Découvrez Musubi en vidéo</h2>

                <video
                    className="video-player"
                    aria-label="Vidéo de présentation de Musubi"
                    width={1080}
                    height={1920}
                    controls
                    playsInline
                    preload="metadata"
                >
                    <source src={videoUrl} type="video/mp4" />
                    <a href={videoUrl}>Ouvrir la vidéo de présentation</a>
                </video>
            </div>
        </section>
    );
}

export default VideoSection;
