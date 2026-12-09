import '../styles/video.css';

function VideoSection() {
    return (
        <section className="video-section" id="video">
            <div className="container">

                <h2>Découvrez Musubi en vidéo</h2>

                <p className="video-description">
                    Découvrez prochainement notre application
                    en images.
                </p>

                <div className="video-container">

                    <div className="video-placeholder">

                        <div
                            className="play-icon"
                            aria-hidden="true"
                        >
                            ▶
                        </div>

                        <p>Vidéo de présentation</p>

                        <span>Bientôt disponible</span>

                    </div>

                </div>

            </div>
        </section>
    );
}

export default VideoSection;