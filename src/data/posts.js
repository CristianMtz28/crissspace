/*Posts del sitio */

export const posts = [
        {
            id: 1,
            title: 'Bienvenidos a CrissSpace',
            slug: 'bienvenidos-a-crissspace',
            content: 'Un espacio para compartir ideas, experiencias y todo aquello que me apasiona.',
            author: 'Cristian Martínez',
            createdAt: '2026-11-22T20:25:00-06:00',
            categories: ['Programación'],
            tags: ['CrissSpace', 'React'],
            cover: {
                type: 'video',
                src: '/posts/vertical-cover.mp4',
                layout: 'side',
                showInFeed: true,
                showInArticle: false,
            },
            type: 'article',
        },
        {
            id: 2,
            title: 'Yo soy Rocky! ¿Para qué esta?...',
            slug: 'yo-soy-rocky',
            content: 'Estoy construyendo mi propio sitio mientras aprendo React, Tailwind CSS y desarrollo web moderno.',
            author: 'Cristian Martínez',
            createdAt: '2026-10-25T17:48:00-06:00',
            categories: ['Cine y series'],
            tags: ['Rocky', 'Legendarias'],
            cover: {
                type: 'youtube',
                src: 'https://www.youtube.com/shorts/cFN4aiGhR2M',
                layout: 'side',
                orientation: 'vertical',
                showInFeed: true,
                showInArticle: false,
            },
            type: 'article',
            contentWarning: {
                enabled: true,
                type: 'spoiler',
                message: 'Esta publicación contiene detalles importantes de la trama de la película o serie. Se recomienda haberla visto antes de continuar.',
            },
        },
        {
            id: 3,
            title: '¿Por qué me gusta tanto Batman?',
            slug: 'por-que-me-gusta-tanto-batman',
            excerpt: '',
            content: `Batman siempre ha sido uno de mis personajes favoritos.

            A diferencia de otros superhéroes, Bruce Wayne no posee poderes sobrenaturales. Su fortaleza nace de su disciplina, inteligencia y determinación.

            Lo que más admiro del personaje es su capacidad de transformar el dolor en un propósito y continuar luchando incluso cuando todo parece estar en su contra.
            
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam tempor, velit ut egestas interdum, eros nulla eleifend nibh, in lacinia tortor augue id est. Integer ornare lectus ante, eu sodales tellus malesuada eget. Nulla maximus, turpis a feugiat rhoncus, lectus ex eleifend massa, in accumsan purus nisi in orci. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Integer id viverra magna. Curabitur nisl velit, sollicitudin id ornare et, faucibus non lorem. Aenean a sagittis ante, a commodo tellus. Nullam vitae vulputate turpis.

            Donec gravida tempor erat in dignissim. Sed sodales posuere urna, a lacinia dui malesuada id. Pellentesque rhoncus sodales turpis vel vestibulum. Nunc mollis diam ac tellus tempor, vel fermentum nunc venenatis. Praesent placerat euismod ipsum, nec varius odio viverra mattis. Fusce tincidunt, sapien ut volutpat accumsan, turpis tortor mattis lorem, et pharetra neque libero sit amet nibh. In efficitur pretium dui sit amet lacinia. Duis scelerisque mi nibh, sit amet fringilla dolor tempus in. Morbi sit amet vulputate massa. Donec et mauris et tortor fermentum placerat eu sed nulla. Etiam sodales lorem eget sem posuere condimentum. Integer nunc odio, viverra in ligula in, rhoncus convallis mi. Curabitur ultrices leo eu augue pharetra dignissim.

            Phasellus posuere nisi eget dolor hendrerit, quis ornare tellus fermentum. Praesent sed est dolor. Fusce molestie nibh quis risus lobortis, nec venenatis diam malesuada. Aenean in volutpat mauris. Curabitur tempor purus vitae dolor commodo feugiat at vitae est. Interdum et malesuada fames ac ante ipsum primis in faucibus. Ut efficitur mauris a velit auctor, id molestie libero rhoncus. Proin quis mattis neque. Sed feugiat tortor risus, non dapibus magna congue id. Suspendisse semper vestibulum risus sed lobortis. Curabitur at leo ac velit sodales ultricies. Mauris scelerisque consequat enim, sed venenatis mi euismod ac. Phasellus sit amet efficitur nibh. Praesent vestibulum facilisis dui. In vel nunc malesuada, mollis risus in, ullamcorper ex. Aenean eu ipsum maximus, sagittis metus nec, vehicula ipsum.

            In orci velit, consequat ac hendrerit ac, mattis quis tellus. Donec rhoncus facilisis ultrices. Cras libero lectus, fermentum vitae sem bibendum, lacinia scelerisque tellus. In sed nibh sem. Mauris eu tortor nec lectus interdum tincidunt at tincidunt nunc. Pellentesque tincidunt massa quis blandit dignissim. Sed feugiat vestibulum dapibus. Praesent dapibus consectetur enim, id congue nisi efficitur eu. Quisque id blandit enim, tempus suscipit eros.

            Vestibulum ultricies purus lorem, a consequat turpis tristique at. Sed lobortis consectetur nunc, quis placerat ante vulputate vitae. Mauris posuere lorem eget lacus molestie, et luctus eros tristique. Ut tempus erat vel tortor accumsan gravida. Vestibulum vel molestie ipsum, non consequat dui. Sed sed nunc ante. Mauris in massa vitae turpis aliquam semper quis quis dui. Aliquam sagittis orci eu mi lacinia ultrices.

            Suspendisse malesuada nunc orci, pulvinar euismod quam tempor ut. Sed convallis mauris non libero tincidunt, ac vehicula tortor ullamcorper. Interdum et malesuada fames ac ante ipsum primis in faucibus. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Nunc ut ullamcorper lectus, tempor ultrices lacus. Nulla facilisi. Nam arcu augue, pulvinar in condimentum sed, dapibus et nisl. Pellentesque consectetur mi sit amet eros imperdiet, sit amet tempus elit facilisis. Ut eleifend tincidunt massa id auctor. Vestibulum convallis auctor ex ut faucibus. Nam vel nunc risus. Aliquam sagittis leo quam. Nullam vel velit accumsan odio molestie posuere vitae a felis. Phasellus erat enim, porttitor ut tortor a, lobortis varius nisl.

            Aenean ut fermentum libero. Aliquam sed dolor ante. Pellentesque porttitor odio mauris, sit amet interdum leo tristique quis. Phasellus non faucibus orci, quis tincidunt odio. Aliquam facilisis mi a diam iaculis rutrum. Nunc porttitor nulla ex, quis sodales orci interdum vel. Ut porta, magna ut efficitur consequat, ligula felis consequat leo, id finibus odio nibh eu ante.

            `,
            author: 'Cristian Martínez',
            createdAt: '2026-01-07T15:12:00-06:00',
            categories: ['Cómics', 'Cine y series', 'Videojuegos'],
            tags: ['Batman', 'DC Comics', 'Gotham'],            
            cover: {
                type: 'image',
                src: '/posts/batman-cover.jpg',
                layout: 'banner',
                showInFeed: true,
                showInArticle: true,
            },
            type: 'article',
        },
        {
            id: 4,
            title: 'Acapulco, te amo mucho!',
            slug: 'acapulco-te-amo-mucho',
            content: [
                {
                    type: 'paragraph',
                    text: 'Acapulco es uno de esos lugares a los que siempre quiero regresar. Hay algo especial en sus playas, sus atardeceres y la tranquilidad de estar frente al mar.',
                },
                {
                    type: 'image',
                    src: '/posts/acapulco-cover.jpeg',
                    alt: 'Fotografía de Acapulco, Guerrero',
                    caption: 'Acapulco, Guerrero, México.',
                },
                {
                    type: 'paragraph',
                    text: 'Cada visita es una oportunidad para desconectarme de la rutina, disfrutar el momento y crear nuevos recuerdos.',
                },
                {
                    type: 'paragraph',
                    text: 'Sin duda, Acapulco siempre tendrá un lugar especial en mi corazón.',
                },
                {
                    type: 'image',
                    src: '/posts/batman-cover.jpg',
                    alt: 'Batman',
                },
                {
                    type: 'paragraph',
                    text: 'Este párrafo es una prueba de contenido después de una segunda imagen.',
                },
            ],
            author: 'Cristian Martínez',
            createdAt: '2026-05-26T12:11:00-06:00',
            categories: ['Viajes'],
            tags: ['Acapulco', 'México'],
            cover: {
                type: 'image',
                src: '/posts/acapulco-cover.jpeg',
                layout: 'side',
                showInFeed: true,
                showInArticle: false,
            },
            type: 'article',
        },
        {
            id: 5,
            type: 'quock',
            content: '¡Mi primer Quock en CrissSpace! 🦇 Hoy seguimos aprendiendo React y construyendo este espacio poco a poco.',
            author: 'Cristian Martínez',
            createdAt: '2026-11-16T10:02:00-06:00',
            categories: ['Programación'],
            tags: ['CrissSpace', 'React'],
        },
        {
            id: 6,
            title: 'Querido... de José Madero es una locura',
            slug: 'querido-de-jose-madero',
            content: 'Quiero mejorar y prácticar lo que he aprendido de React',
            author: 'Cristian Martínez',
            createdAt: '2026-07-10T09:11:00-06:00',
            categories: ['Música'],
            type: 'article',
            cover: {
                type: 'youtube',
                src: 'https://youtu.be/4TnoY0MBm48?si=H0WVfwURHczwCnTK',
                layout: 'banner',
                showInFeed: true,
                showInArticle: true,
            },
            tags: ['JoseMadero', 'Querido'],
        },
        {
            id: 7,
            title: 'GTA VI, la experiencia de volver a casa...pero diferente',
            slug: 'gta-vi-la-experiencia-de-volver-a-casa',
            content: 'Quiero mejorar y prácticar lo que he aprendido de React',
            author: 'Cristian Martínez',
            createdAt: '2026-02-16T07:15:00-06:00',
            categories: ['Videojuegos'],
            type: 'article',
            cover: {
                type: 'video',
                src: '/posts/gtavi-cover.mp4',
                layout: 'banner',
                showInFeed: true,
                showInArticle: true,
            },
            tags: ['GTA', 'GTAVI', 'PlayStation'],
        },
        {
            id: 8,
            title: 'De ser finalista a no clasificar... Pumas fuera de la liguilla',
            slug: 'pumas-fuera-de-la-liguilla',
            content: 'Quiero mejorar y prácticar lo que he aprendido de React',
            author: 'Cristian Martínez',
            createdAt: '2026-08-27T06:02:00-06:00',
            categories: ['Fútbol'],
            type: 'article',
            tags: ['Pumas', 'LigaMX'],
        },
        {
            id: 9,
            type: 'quock',
            content: 'No cabe duda que Dios le da sus peores celibatos a sus guerreros más cachondos 😫',
            author: 'Cristian Martínez',
            createdAt: '2026-11-24T10:02:00-06:00',
            contentWarning: {
                enabled: true,
                type: 'humor',
                message: 'Esta publicación puede contener humor negro, sátira o lenguaje explícito.',
            },
        },
    ];