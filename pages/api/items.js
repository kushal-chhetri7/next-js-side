// pages/api/items.js
const items = [
    {
        id: 1,
        name: "Sample Item 1",
        description: "This is a description of sample item 1",
        createdAt: new Date().toISOString()
    },
    {
        id: 2,
        name: "Sample Item 2",
        description: "This is a description of sample item 2",
        createdAt: new Date(Date.now() - 86400000).toISOString() // 1 day ago
    },
    {
        id: 3,
        name: "Sample Item 3",
        description: "This is a description of sample item 3",
        createdAt: new Date(Date.now() - 172800000).toISOString() // 2 days ago
    }
];

export default function handler(req, res) {
    // Enable CORS
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if (req.method === 'OPTIONS') {
        // Handle OPTIONS request for CORS preflight
        return res.status(200).end();
    }

    if (req.method === 'GET') {
        // Return all items
        return res.status(200).json(items);
    }

    if (req.method === 'POST') {
        try {
            const newItem = req.body;

            // Simple validation
            if (!newItem.name || !newItem.description) {
                return res.status(400).json({ error: 'Name and description are required' });
            }

            // Add ID and creation date
            const item = {
                ...newItem,
                id: items.length + 1,
                createdAt: new Date().toISOString()
            };

            // Add to items array (in a real app, this would persist to a database)
            items.push(item);

            return res.status(201).json(item);
        } catch (error) {
            return res.status(500).json({ error: 'Failed to add item' });
        }
    }

    // Method not allowed
    return res.status(405).json({ error: `Method ${req.method} not allowed` });
}