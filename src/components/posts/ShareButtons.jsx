/*Código para crear los botones de "compartir" de las publicaciones*/

import { useState, useEffect } from 'react';
import { FaFacebookF, FaWhatsapp } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import { Link, Check } from 'lucide-react';

function ShareButtons({ title, slug }) {

    const [copyStatus, setCopyStatus] = useState('idle');

    const articleUrl = `${window.location.origin}/blog/${slug}`;

    const encodedUrl = encodeURIComponent(articleUrl);
    const encodedTitle = encodeURIComponent(title);

    const shareUrls = {
        facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
        x: `https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`,
        whatsapp: `https://wa.me/?text=${encodedTitle}%20${encodedUrl}`,
    };

    async function handleCopyLink() {
        try {
            await navigator.clipboard.writeText(articleUrl);
            setCopyStatus('copied');
        } catch {
            setCopyStatus('error');
        }
    }

    useEffect(() => {
        if (copyStatus === 'idle') return;

        const timeout = setTimeout(() => {
            setCopyStatus('idle');
        }, 2000);

        return () => clearTimeout(timeout);
    }, [copyStatus]);

    const socialButtons = [
        {
            id: 'facebook',
            label: 'Compartir en Facebook',
            icon: FaFacebookF,
            url: shareUrls.facebook,
        },
        {
            id: 'x',
            label: 'Compartir en X',
            icon: FaXTwitter,
            url: shareUrls.x,
        },
        {
            id: 'whatsapp',
            label: 'Compartir en WhatsApp',
            icon: FaWhatsapp,
            url: shareUrls.whatsapp,
        },
    ];

    const buttonClass = `
        inline-flex h-9 w-9 shrink-0 cursor-pointer
        items-center justify-center rounded-lg
        border border-gray-200
        text-[#8B6A32]
        transition-colors duration-200
        hover:border-[#8B6A32] hover:bg-[#F5EFE3]
        focus-visible:outline-2
        focus-visible:outline-offset-2
        focus-visible:outline-[#8B6A32]
        dark:border-[#39372F]
        dark:text-[#DDBC7C]
        dark:hover:border-[#DDBC7C]
        dark:hover:bg-[#29271F]
        dark:focus-visible:outline-[#DDBC7C]
    `;

    return (
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-gray-200 pt-6 dark:border-[#39372F]">

            <span className="text-sm font-medium text-gray-500 dark:text-[#AAA9A3]">
                Compartir artículo
            </span>

            <div className="flex items-center gap-2">

                {socialButtons.map(({ id, label, icon: Icon, url }) => (
                    <a
                        key={id}
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={label}
                        title={label}
                        className={buttonClass}
                    >
                        <Icon size={16} aria-hidden="true" />
                    </a>
                ))}

                <button
                    type="button"
                    onClick={handleCopyLink}
                    aria-label="Copiar enlace"
                    title={copyStatus === 'copied' ? '¡Enlace copiado!' : 'Copiar enlace'}
                    className={`${buttonClass} ${
                        copyStatus === 'copied'
                            ? 'border-green-600! text-green-600! bg-green-50! dark:border-green-400! dark:text-green-400! dark:bg-green-950/30!'
                            : ''
                    }`}
                >
                    {copyStatus === 'copied' ? (
                        <Check size={16} aria-hidden="true" />
                    ) : (
                        <Link size={16} aria-hidden="true" />
                    )}
                </button>

            </div>

            <p
                role="status"
                aria-live="polite"
                className={`w-full text-right text-xs ${
                    copyStatus === 'error'
                        ? 'text-red-600 dark:text-red-400'
                        : 'text-green-600 dark:text-green-400'
                }`}
            >
                {copyStatus === 'copied' && '¡Enlace copiado!'}
                {copyStatus === 'error' && 'No se pudo copiar el enlace. Inténtalo nuevamente.'}
            </p>

        </div>
    );
}

export default ShareButtons;