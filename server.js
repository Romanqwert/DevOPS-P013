const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="es">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Hola Mundo DevOps</title>
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;800&display=swap" rel="stylesheet">
        <style>
            :root {
                --primary: #00f2fe;
                --secondary: #4facfe;
                --bg-color: #0f172a;
                --glass-bg: rgba(255, 255, 255, 0.05);
                --glass-border: rgba(255, 255, 255, 0.1);
                --text-color: #f8fafc;
            }

            * {
                box-sizing: border-box;
                margin: 0;
                padding: 0;
            }

            body {
                font-family: 'Inter', sans-serif;
                background-color: var(--bg-color);
                color: var(--text-color);
                display: flex;
                justify-content: center;
                align-items: center;
                min-height: 100vh;
                overflow: hidden;
                position: relative;
            }

            /* Animated background blobs */
            .blob {
                position: absolute;
                border-radius: 50%;
                filter: blur(80px);
                z-index: 0;
                animation: float 10s infinite alternate ease-in-out;
            }

            .blob-1 {
                width: 400px;
                height: 400px;
                background: rgba(79, 172, 254, 0.4);
                top: -10%;
                left: -10%;
            }

            .blob-2 {
                width: 500px;
                height: 500px;
                background: rgba(0, 242, 254, 0.3);
                bottom: -20%;
                right: -10%;
                animation-delay: -5s;
            }

            .glass-container {
                position: relative;
                z-index: 1;
                background: var(--glass-bg);
                backdrop-filter: blur(16px);
                -webkit-backdrop-filter: blur(16px);
                border: 1px solid var(--glass-border);
                border-radius: 24px;
                padding: 4rem;
                text-align: center;
                max-width: 600px;
                width: 90%;
                box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
                transform: translateY(0);
                transition: transform 0.3s ease, box-shadow 0.3s ease;
            }

            .glass-container:hover {
                transform: translateY(-5px);
                box-shadow: 0 30px 60px -15px rgba(0, 0, 0, 0.6);
            }

            h1 {
                font-size: 3.5rem;
                font-weight: 800;
                margin-bottom: 1rem;
                background: linear-gradient(135deg, var(--primary), var(--secondary));
                -webkit-background-clip: text;
                -webkit-text-fill-color: transparent;
                background-clip: text;
            }

            p {
                font-size: 1.25rem;
                line-height: 1.6;
                color: #cbd5e1;
                margin-bottom: 2rem;
            }

            .badge {
                display: inline-block;
                padding: 0.5rem 1rem;
                background: rgba(255, 255, 255, 0.1);
                border: 1px solid rgba(255, 255, 255, 0.2);
                border-radius: 50px;
                font-size: 0.875rem;
                font-weight: 600;
                letter-spacing: 1px;
                text-transform: uppercase;
                margin-bottom: 1.5rem;
            }

            .icon-container {
                display: flex;
                justify-content: center;
                gap: 1.5rem;
                margin-top: 2rem;
            }

            .icon-container img {
                width: 48px;
                height: 48px;
                opacity: 0.8;
                transition: opacity 0.3s, transform 0.3s;
                cursor: pointer;
            }

            .icon-container img:hover {
                opacity: 1;
                transform: scale(1.1) rotate(5deg);
            }

            @keyframes float {
                0% { transform: translate(0, 0) rotate(0deg); }
                100% { transform: translate(30px, 50px) rotate(15deg); }
            }

            @media (max-width: 640px) {
                h1 { font-size: 2.5rem; }
                .glass-container { padding: 2.5rem; }
            }
        </style>
    </head>
    <body>
        <div class="blob blob-1"></div>
        <div class="blob blob-2"></div>
        
        <div class="glass-container">
            <div class="badge">DevOps Pipeline</div>
            <h1>¡Hola Mundo!</h1>
            <p>Bienvenido a mi primera aplicación web containerizada. Lista para ser desplegada en cualquier lugar gracias a la magia de Docker.</p>
            
            <div class="icon-container">
                <!-- Docker Icon -->
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M22.9566 9.69741C22.8466 9.62044 22.3168 8.44186 21.0544 8.2323C21.026 8.22562 21.0028 8.20455 20.993 8.17688C20.4578 6.54145 19.3496 5.86725 18.2721 5.48512C18.2562 5.47953 18.2435 5.46743 18.2372 5.45187C18.1763 5.29749 18.0645 4.8876 17.5849 4.82194C17.5683 4.81966 17.5516 4.82397 17.5387 4.83391C16.8927 5.33405 16.5937 6.00287 16.5367 6.45265C16.5342 6.47214 16.5208 6.4883 16.5019 6.49463C16.3262 6.55325 16.1423 6.63412 15.9525 6.74103H15.9324C15.8906 6.74103 15.8566 6.77503 15.8566 6.8168V11.233H1.04337C1.0016 11.233 0.96759 11.267 0.96759 11.3088C0.96759 16.7118 5.37894 21.1232 10.7819 21.1232C14.7335 21.1232 18.1633 18.7753 19.8242 15.3533L20.2505 14.475C20.2588 14.4578 20.2769 14.4468 20.2961 14.4468H22.9566C22.9984 14.4468 23.0324 14.4128 23.0324 14.3711V9.77322C23.0324 9.73699 23.0039 9.70757 22.9677 9.70757H22.9566Z" fill="#2496ED"/>
                    <path d="M4.68652 11.2329H7.11219V8.80726H4.68652V11.2329Z" fill="#2496ED"/>
                    <path d="M7.74707 11.2329H10.1727V8.80726H7.74707V11.2329Z" fill="#2496ED"/>
                    <path d="M10.8076 11.2329H13.2333V8.80726H10.8076V11.2329Z" fill="#2496ED"/>
                    <path d="M10.8076 8.1723H13.2333V5.74663H10.8076V8.1723Z" fill="#2496ED"/>
                    <path d="M7.74707 8.1723H10.1727V5.74663H7.74707V8.1723Z" fill="#2496ED"/>
                    <path d="M7.74707 5.11166H10.1727V2.68599H7.74707V5.11166Z" fill="#2496ED"/>
                </svg>
                
                <!-- Node.js Icon -->
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12.0001 0L1.71436 5.86435V18.1356L12.0001 24L22.2858 18.1356V5.86435L12.0001 0ZM20.675 17.2023L12.0001 22.1387L3.32521 17.2023V6.7977L12.0001 1.86134L20.675 6.7977V17.2023Z" fill="#339933"/>
                    <path d="M16.6346 14.1539C16.6346 15.6961 15.0211 16.5912 12.0465 16.5912C8.61864 16.5912 7.21852 15.6026 7.00977 14.1209H9.41872C9.55392 14.8093 10.3702 15.1132 12.0465 15.1132C13.8034 15.1132 14.2882 14.7397 14.2882 14.3314C14.2882 13.9113 13.7915 13.62 11.2393 13.2115C8.30983 12.7554 7.04505 12.055 7.04505 10.4215C7.04505 8.78807 8.52458 7.91264 11.9641 7.91264C15.1388 7.91264 16.5029 8.76554 16.6441 10.2246H14.2294C14.1351 9.53609 13.4414 9.38466 11.9641 9.38466C10.5106 9.38466 9.47765 9.69974 9.47765 10.2952C9.47765 10.8789 10.1947 11.089 12.3524 11.4158C15.3508 11.8711 16.6346 12.6303 16.6346 14.1539Z" fill="#339933"/>
                </svg>
            </div>
        </div>
    </body>
    </html>
  `);
});

app.listen(port, () => {
  console.log(`Aplicación ejecutándose en http://localhost:${port}`);
});
