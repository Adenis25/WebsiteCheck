// 1. Thërrasim libraritë
const express = require('express');
const cors = require('cors');
// KUJDES: Këtu vendos SECRET KEY (fillon me sk_test_...)
const stripe = require('stripe')('sk_test_51Erk4yFSpspoyh9IdKAHTeqKwMegn4EfDuvKVocin86SWv47plCZky4XTY7IHInCWdt5Y850CidVeUbqNKTZhqPh00uEC3OuF7'); 

const app = express();

// 2. Lejojmë Frontend-in të flasë me Serverin
app.use(cors());
app.use(express.static('public')); // Nëse ke fajlla statikë
app.use(express.json());

// 3. Rruga ku Frontend-i do dërgojë kërkesën
app.post('/create-checkout-session', async (req, res) => {
    try {
        // Marrim listën e produkteve nga Frontend-i
        const items = req.body.items; 
        
        // Krijojmë një listë të pastër për Stripe
        // (Këtu ti mund të kontrollosh çmimet në database për siguri maksimale, 
        // por për fillim po i marrim siç vijnë).
        const lineItems = items.map(item => {
            return {
                price_data: {
                    currency: 'eur',
                    product_data: {
                        name: item.name,
                        // images: [item.image], // Opsionale: Mund të shtosh foto
                    },
                    unit_amount: Math.round(item.price * 100), // Stripe punon me cent (20€ = 2000 cent)
                },
                quantity: item.quantity,
            };
        });

        // 4. Krijojmë Sesionin në Stripe
        const session = await stripe.checkout.sessions.create({
            payment_method_types: ['card'],
            line_items: lineItems,
            mode: 'payment',
            // Ku të shkojë klienti pasi paguan?
            success_url: 'http://127.0.0.1:5500/success.html',
            cancel_url: 'http://127.0.0.1:5500/checkout.html',
        });

        // I kthejmë Frontend-it linkun e pagesës
        res.json({ url: session.url });

    } catch (e) {
        res.status(500).json({ error: e.message });
    }
});

// 5. Ndezim Serverin
// app.listen(4242, () => console.log("🚀 Serveri u ndez në portën 4242!"));
// Merr portën nga sistemi ose përdor 4242 nëse je në localhost
const PORT = process.env.PORT || 4242;
app.listen(PORT, () => console.log(`🚀 Serveri u ndez në portën ${PORT}!`));