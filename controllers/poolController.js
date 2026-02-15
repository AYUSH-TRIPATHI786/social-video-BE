const pool = require('../config/db');

exports.getProfiles = async (req, res) => {
  const userId = req.userId;

  try {
    const addedUserIds = await pool.query(
      'SELECT added_user_id FROM pools WHERE user_id = $1',
      [userId]
    );

    const excludedIds = [userId, ...addedUserIds.rows.map(r => r.added_user_id)];

    const placeholders = excludedIds.map((_, i) => `$${i + 1}`).join(',');

    const result = await pool.query(
      `SELECT id, name, age, location, about, currently_into, ask_me_about, created_at 
       FROM users 
       WHERE id NOT IN (${placeholders}) 
       ORDER BY created_at DESC 
       LIMIT 50`,
      excludedIds
    );

    const profiles = await Promise.all(
      result.rows.map(async (user) => {
        const photos = await pool.query('SELECT url FROM photos WHERE user_id = $1 ORDER BY order_index', [user.id]);
        const prompts = await pool.query('SELECT question, answer FROM prompts WHERE user_id = $1 ORDER BY order_index', [user.id]);
        const interests = await pool.query('SELECT label FROM interests WHERE user_id = $1', [user.id]);

        return {
          ...user,
          photos: photos.rows.map(p => p.url),
          prompts: prompts.rows,
          interests: interests.rows.map(i => i.label)
        };
      })
    );

    res.json(profiles);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
};

exports.addToPool = async (req, res) => {
  const userId = req.userId;
  const { addedUserId } = req.body;

  if (userId === addedUserId) {
    return res.status(400).json({ error: 'Cannot add yourself' });
  }

  try {
    await pool.query(
      'INSERT INTO pools (user_id, added_user_id) VALUES ($1, $2) ON CONFLICT DO NOTHING',
      [userId, addedUserId]
    );

    res.status(201).json({ success: true });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
};

exports.getPool = async (req, res) => {
  const userId = req.userId;

  try {
    const result = await pool.query(
      `SELECT u.id, u.name, u.age, u.location, u.about 
       FROM users u 
       INNER JOIN pools p ON u.id = p.added_user_id 
       WHERE p.user_id = $1`,
      [userId]
    );

    const profiles = await Promise.all(
      result.rows.map(async (user) => {
        const photos = await pool.query('SELECT url FROM photos WHERE user_id = $1 ORDER BY order_index LIMIT 1', [user.id]);
        const interests = await pool.query('SELECT label FROM interests WHERE user_id = $1 LIMIT 5', [user.id]);

        return {
          ...user,
          photos: photos.rows.map(p => p.url),
          interests: interests.rows.map(i => i.label)
        };
      })
    );

    res.json(profiles);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
};

exports.getIncoming = async (req, res) => {
  const userId = req.userId;

  try {
    const result = await pool.query(
      `SELECT u.id, u.name, u.age, u.location, p.created_at as added_at 
       FROM users u 
       INNER JOIN pools p ON u.id = p.user_id 
       WHERE p.added_user_id = $1 
       AND NOT EXISTS (
         SELECT 1 FROM pools p2 
         WHERE p2.user_id = $1 AND p2.added_user_id = u.id
       )`,
      [userId]
    );

    const profiles = await Promise.all(
      result.rows.map(async (user) => {
        const photos = await pool.query('SELECT url FROM photos WHERE user_id = $1 ORDER BY order_index LIMIT 1', [user.id]);

        return {
          ...user,
          photos: photos.rows.map(p => p.url)
        };
      })
    );

    res.json(profiles);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
};

exports.getMatches = async (req, res) => {
  const userId = req.userId;

  try {
    const result = await pool.query(
      `SELECT u.id, u.name, u.age, u.location, u.about 
       FROM users u 
       INNER JOIN pools p1 ON u.id = p1.added_user_id 
       INNER JOIN pools p2 ON u.id = p2.user_id 
       WHERE p1.user_id = $1 AND p2.added_user_id = $1`,
      [userId]
    );

    const profiles = await Promise.all(
      result.rows.map(async (user) => {
        const photos = await pool.query('SELECT url FROM photos WHERE user_id = $1 ORDER BY order_index', [user.id]);
        const prompts = await pool.query('SELECT question, answer FROM prompts WHERE user_id = $1 ORDER BY order_index', [user.id]);
        const interests = await pool.query('SELECT label FROM interests WHERE user_id = $1', [user.id]);

        return {
          ...user,
          photos: photos.rows.map(p => p.url),
          prompts: prompts.rows,
          interests: interests.rows.map(i => i.label)
        };
      })
    );

    res.json(profiles);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
};

exports.checkMutual = async (req, res) => {
  const userId = req.userId;
  const { targetId } = req.params;

  try {
    const result = await pool.query(
      `SELECT 
        EXISTS(SELECT 1 FROM pools WHERE user_id = $1 AND added_user_id = $2) as user_added,
        EXISTS(SELECT 1 FROM pools WHERE user_id = $2 AND added_user_id = $1) as target_added`,
      [userId, targetId]
    );

    const mutual = result.rows[0].user_added && result.rows[0].target_added;

    res.json({ mutual });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
};

exports.reportUser = async (req, res) => {
  const reporterId = req.userId;
  const { reportedUserId, reason } = req.body;

  if (!reportedUserId || !reason) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  try {
    await pool.query(
      'INSERT INTO reports (reporter_id, reported_user_id, reason) VALUES ($1, $2, $3)',
      [reporterId, reportedUserId, reason]
    );

    res.status(201).json({ success: true });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
};