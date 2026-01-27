This is a great idea.We will structure the app exactly like the "React Essentials" pattern:

ClubHeader: The visual top section with dynamic text.

    SessionCard(Like CoreComponent): To display the classes fetched from your database.

        PricingSection(Like Examples / TabButton): To toggle between Monthly, Quarterly, and Yearly plans interactively.

Here is how we build this Kickboxing Club App.

    Step 1: Global Styling(The "Clean & Efficient" Look)

First, let's define your White, Orange, and Green theme variables.

File: src / index.css(Replace everything with this)

code
CSS
download
content_copy
expand_less
:root {
    --color - main: #ffffff;       /* White */
    --color - secondary: #ff6600;  /* Orange - Kickboxing energy */
    --color - accent: #28a745;     /* Green - Success/Active */
    --color - text: #333333;       /* Dark Grey */
    --color - bg - grey: #f4f4f4;
}

body {
    margin: 0;
    font - family: 'Roboto', sans - serif;
    background - color: var(--color - main);
    color: var(--color - text);
    -webkit - font - smoothing: antialiased;
}

h1, h2, h3 {
    margin: 0;
}

/* Utilities */
.container {
    max - width: 1000px;
    margin: 0 auto;
    padding: 2rem;
}
Step 2: Create Component 1 - The Header

This handles the "random word" logic(Fun, Intense, Disciplined) just like your example.

    File: src / components / Header / ClubHeader.jsx

code
Jsx
download
content_copy
expand_less
import './ClubHeader.css';

const descriptors = ['Intense', 'Disciplined', 'Powerful', 'Fun', 'Essential', 'Dynamic'];

function genRandomInt(max) {
    return Math.floor(Math.random() * (max + 1));
}

export default function ClubHeader() {
    const description = descriptors[genRandomInt(5)];

    return (
        <header className="club-header">
            <div className="overlay">
                <h1>KICKBOXING CLUB</h1>
                <p>
                    {description} training for everyone.
                    Master the art, build the body.
                </p>
            </div>
        </header>
    );
}

File: src / components / Header / ClubHeader.css

code
CSS
download
content_copy
expand_less
    .club - header {
    background - color: #222; /* Fallback */
    /* You can add a background image URL here later */
    background: linear - gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)), url('https://images.unsplash.com/photo-1599058945522-28d584b6f0ff?q=80&w=1000&auto=format&fit=crop');
    background - size: cover;
    background - position: center;
    color: white;
    text - align: center;
    padding: 4rem 2rem;
    border - bottom: 5px solid var(--color - secondary);
}

.club - header h1 {
    font - size: 3rem;
    margin - bottom: 0.5rem;
    color: var(--color - secondary);
    text - shadow: 2px 2px 4px rgba(0, 0, 0, 0.5);
}
Step 3: Create Component 2 - Session Card

This replaces CoreComponent.It will take props like title, trainer, and time that we get from your API.

    File: src / components / Sessions / SessionCard.jsx

code
Jsx
download
content_copy
expand_less
import './SessionCard.css';

export default function SessionCard({ typeTitle, focus, startTime, trainerName }) {
    return (
        <li className="session-card">
            <h3>{typeTitle}</h3>
            <span className="time-badge">{startTime}</span>
            <p className="focus">Focus: {focus}</p>
            <div className="trainer-info">
                <small>Trainer:</small>
                <strong>{trainerName}</strong>
            </div>
        </li>
    );
}

File: src / components / Sessions / SessionCard.css

code
CSS
download
content_copy
expand_less
    .session - card {
    list - style: none;
    background - color: var(--color - bg - grey);
    border: 1px solid #ddd;
    border - radius: 8px;
    padding: 1.5rem;
    text - align: center;
    transition: transform 0.2s;
    box - shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
}

.session - card:hover {
    transform: translateY(-5px);
    border - color: var(--color - secondary);
}

.session - card h3 {
    color: var(--color - secondary);
    margin - bottom: 10px;
}

.time - badge {
    background - color: var(--color - accent);
    color: white;
    padding: 4px 8px;
    border - radius: 4px;
    font - size: 0.9rem;
    font - weight: bold;
}

.focus {
    margin: 15px 0;
    font - style: italic;
    color: #555;
}
Step 4: Create Component 3 - Pricing Tabs

This replaces the TabButton and Examples section.It allows users to click Monthly, Quarterly, or Yearly to see details.

    File: src / components / Pricing / TabButton.jsx

code
Jsx
download
content_copy
expand_less
export default function TabButton({ children, onSelect, isSelected }) {
    return (
        <li>
            <button
                className={isSelected ? 'active' : undefined}
                onClick={onSelect}
            >
                {children}
            </button>
        </li>
    );
}

File: src / components / Pricing / PricingSection.jsx(Container for logic)

    code
Jsx
download
content_copy
expand_less
import { useState } from 'react';
import TabButton from './TabButton.jsx';
import './PricingSection.css';

// Hardcoded data for now (since we haven't made a PricesController yet)
const PRICING_DATA = {
    monthly: {
        title: 'Monthly Membership',
        price: '299 kr',
        description: 'Perfect for beginners who want to try it out. Cancel anytime.',
        perk: 'Access to all sessions'
    },
    quarterly: {
        title: 'Quarterly Plan',
        price: '699 kr',
        description: 'Commit to your fitness. Save money by paying every 3 months.',
        perk: 'Free Boxing Gloves included'
    },
    yearly: {
        title: 'Yearly Pro',
        price: '999 kr',
        description: 'The ultimate commitment. Best value for money.',
        perk: 'Free Personal Training Session'
    }
};

export default function PricingSection() {
    const [selectedTab, setSelectedTab] = useState('monthly');

    function handleSelect(selectedButton) {
        setSelectedTab(selectedButton);
    }

    return (
        <section id="pricing" className="pricing-container">
            <h2>Select Your Plan</h2>
            <menu>
                <TabButton isSelected={selectedTab === 'monthly'} onSelect={() => handleSelect('monthly')}>Monthly</TabButton>
                <TabButton isSelected={selectedTab === 'quarterly'} onSelect={() => handleSelect('quarterly')}>Quarterly</TabButton>
                <TabButton isSelected={selectedTab === 'yearly'} onSelect={() => handleSelect('yearly')}>Yearly</TabButton>
            </menu>

            <div id="tab-content" className="price-card">
                <h3>{PRICING_DATA[selectedTab].title}</h3>
                <div className="price-tag">{PRICING_DATA[selectedTab].price}</div>
                <p>{PRICING_DATA[selectedTab].description}</p>
                <div className="perk-badge">{PRICING_DATA[selectedTab].perk}</div>
            </div>
        </section>
    );
}

File: src / components / Pricing / PricingSection.css

code
CSS
download
content_copy
expand_less
    .pricing - container {
    padding: 2rem;
    text - align: center;
    background - color: #fff;
}

menu {
    list - style: none;
    padding: 0;
    margin - bottom: 2rem;
    display: flex;
    justify - content: center;
    gap: 10px;
}

menu button {
    padding: 10px 20px;
    border: none;
    background: transparent;
    color: var(--color - text);
    cursor: pointer;
    font - size: 1.1rem;
    border - bottom: 3px solid transparent;
}

menu button: hover, menu button.active {
    color: var(--color - secondary);
    border - bottom: 3px solid var(--color - secondary);
}

.price - card {
    background - color: var(--color - bg - grey);
    padding: 2rem;
    border - radius: 8px;
    max - width: 500px;
    margin: 0 auto;
    box - shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
}

.price - tag {
    font - size: 2.5rem;
    font - weight: bold;
    color: var(--color - accent); /* Green for money */
    margin: 1rem 0;
}

.perk - badge {
    display: inline - block;
    background - color: var(--color - secondary);
    color: white;
    padding: 5px 10px;
    border - radius: 15px;
    margin - top: 10px;
    font - size: 0.9rem;
}
Step 5: Assemble App.jsx

Now we bring it all together.We fetch the data from your API for the sessions, but keep the pricing static for now.

    File: src / App.jsx

code
Jsx
download
content_copy
expand_less
import { useState, useEffect } from 'react';
import axios from 'axios';

// Components
import ClubHeader from './components/Header/ClubHeader.jsx';
import SessionCard from './components/Sessions/SessionCard.jsx';
import PricingSection from './components/Pricing/PricingSection.jsx';

// Styling
import './App.css'; // Just keep this empty or default
import './index.css'; // This has our global variables

function App() {
    const [sessions, setSessions] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // REPLACE PORT WITH YOUR ACTUAL API PORT (e.g. 7123)
        const API_URL = 'https://localhost:7123/api/Sessions';

        axios.get(API_URL)
            .then(response => {
                setSessions(response.data);
                setIsLoading(false);
            })
            .catch(error => {
                console.error("Error fetching sessions:", error);
                setIsLoading(false);
            });
    }, []);

    return (
        <div>
            <ClubHeader />

            <main className="container">

                {/* Section 1: Dynamic Data from Database */}
                <section id="sessions">
                    <h2 style={{ textAlign: 'center', marginBottom: '20px', color: '#ff6600' }}>
                        Today's Sessions
                    </h2>

                    {isLoading ? (
                        <p style={{ textAlign: 'center' }}>Loading schedule...</p>
                    ) : (
                        <ul style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px', padding: 0 }}>
                            {sessions.map((session) => (
                                <SessionCard
                                    key={session.sessionID}
                                    typeTitle={session.sessionType?.typeTitle} // Navigating the object
                                    focus={session.focus}
                                    startTime={session.startTime}
                                    trainerName={session.trainer?.user?.firstName}
                                />
                            ))}
                        </ul>
                    )}
                </section>

                <hr style={{ margin: '40px 0', borderTop: '1px solid #ddd' }} />

                {/* Section 2: Interactive Pricing (State Example) */}
                <PricingSection />

            </main>
        </div>
    );
}

export default App;
How to Run This

Ensure your C# API is running(Press F5 in Visual Studio).

Check the API Port number in App.jsx matches the one in your browser address bar.

In VS Code terminal: npm run dev.

You now have a clean, component - based structure matching the "Essentials" philosophy, connected to your real database!