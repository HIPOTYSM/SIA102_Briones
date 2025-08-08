const express = require('express');
const app = express();
const PORT = 3000;

app.get('/', (req, res) => {
    res.send(`
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <title>Maintenance</title>
            <style>
                body {
                    background-color: #e8f4fd;
                    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    height: 100vh;
                    margin: 0;
                }

                .message-box {
                    background-color: #ffffff;
                    padding: 40px 60px;
                    border-radius: 20px;
                    text-align: center;
                    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15);
                    border: 1px solid #d0e7f9;
                }

                .message-box h1 {
                    color: #0077cc;
                    font-size: 32px;
                    margin-bottom: 15px;
                }

                .message-box p {
                    color: #333333;
                    font-size: 17px;
                    margin: 0;
                    line-height: 1.6;
                }
            </style>
        </head>
        <body>
            <div class="message-box">
                <h1>Maintenance in Progress</h1>
                <p>Our site is currently undergoing scheduled maintenance.<br>Please check back soon. Thank you for your understanding.</p>
            </div>
        </body>
        </html>
    `);
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
