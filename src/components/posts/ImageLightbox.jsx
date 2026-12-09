import { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';

/* Visor reutilizable de imágenes de CrissSpace */
function ImageLightbox({ src, alt, className = '' }) {
    const [isOpen, setIsOpen] = useState(false);
    const dialogRef = useRef(null);

    useEffect(() => {
        if (!isOpen) return;

        const dialog = dialogRef.current;
        const previousOverflow = document.body.style.overflow;

        dialog.showModal();
        document.body.style.overflow = 'hidden';

        return () => {
            dialog.close();
            document.body.style.overflow = previousOverflow;
        };
    }, [isOpen]);

    function closeLightbox() {
        setIsOpen(false);
    }

    return (
        <>
            <button
                type="button"
                onClick={() => setIsOpen(true)}
                className="block w-full cursor-zoom-in"
                aria-label={`Ampliar imagen: ${alt}`}
            >
                <img
                    src={src}
                    alt={alt}
                    className={className}
                />
            </button>

            {isOpen && (
                <dialog
                    ref={dialogRef}
                    aria-label="Visor de imágenes"
                    onCancel={(event) => {
                        event.preventDefault();
                        closeLightbox();
                    }}
                    onClick={(event) => {
                        if (event.target === event.currentTarget) {
                            closeLightbox();
                        }
                    }}
                    className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none items-center justify-center border-0 bg-transparent p-6 backdrop:bg-black/90 open:flex"
                >
                    <button
                        type="button"
                        onClick={closeLightbox}
                        aria-label="Cerrar imagen"
                        className="absolute top-5 right-5 z-10 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
                    >
                        <X size={24} />
                    </button>

                    <img
                        src={src}
                        alt={alt}
                        className="max-h-[85dvh] max-w-full rounded-sm object-contain"
                    />
                </dialog>
            )}
        </>
    );
}

export default ImageLightbox;