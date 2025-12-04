let subscriptions = [];

const subscribe = (req, res) => {
  const { email } = req.body;
  if (!email) {
    return res.status(400).json({ error: 'Email is required' });
  }

  if (subscriptions.find(sub => sub.email === email)) {
    return res.status(400).json({ error: 'Email already subscribed' });
  }

  const subscription = {
    id: subscriptions.length + 1,
    email,
    subscribedAt: new Date().toISOString()
  };

  subscriptions.push(subscription);
  res.status(201).json({ message: 'Successfully subscribed to Porto Beauty Club!', subscription });
};

const getSubscriptions = (req, res) => {
  res.json(subscriptions);
};

module.exports = {
  subscribe,
  getSubscriptions
};