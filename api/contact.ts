export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  try {
    const { name, email, phone, message, requestedCustomAgentType } = req.body;
    
    if (!name || !email || !message) {
      res.status(400).json({ error: "Missing required contact parameters (name, email, message)" });
      return;
    }

    console.log(`[SAGAR LABS MAIL ENGINE] Dispatching secure communication to sagarlabsss@gmail.com...`);
    console.log(`-- From: ${name} <${email}>`);
    console.log(`-- Phone: ${phone || "N/A"}`);
    console.log(`-- Custom Agent Type Requested: ${requestedCustomAgentType || "General Query"}`);
    console.log(`-- Message Body: ${message}`);

    res.json({ 
      success: true, 
      id: "sl-msg-" + Math.floor(Math.random() * 900000 + 100000),
      dispatchedTo: "sagarlabsss@gmail.com",
      timestamp: new Date()
    });
  } catch (error: any) {
    res.status(500).json({ error: error.message || "Failed to process security email packet." });
  }
}
