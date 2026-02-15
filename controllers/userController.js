const pool = require('../config/db');

exports.getUser = async (req, res) => {
  const { userId } = req.params;

  try {
    const userResult = await pool.query('SELECT id, name, age, location, about, currently_into, ask_me_about, accent_theme, show_age, show_location, show_active_status, created_at FROM users WHERE id = $1', [userId]);

    if (userResult.rows.length === 0) {
      return res.status(404).json({ error: 'User not found' });
    }

    const user = userResult.rows[0];

    const photosResult = await pool.query('SELECT url FROM photos WHERE user_id = $1 ORDER BY order_index', [userId]);
    const promptsResult = await pool.query('SELECT question, answer FROM prompts WHERE user_id = $1 ORDER BY order_index', [userId]);
    const interestsResult = await pool.query('SELECT label FROM interests WHERE user_id = $1', [userId]);

    user.photos = photosResult.rows.map(p => p.url);
    user.prompts = promptsResult.rows;
    user.interests = interestsResult.rows.map(i => i.label);

    res.json(user);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
};

exports.updateUser = async (req, res) => {
  const userId = req.userId;
  const { name, age, location, about, currently_into, ask_me_about, accent_theme, show_age, show_location, show_active_status, photos, prompts, interests } = req.body;

  try {
    await pool.query(
      'UPDATE users SET name = $1, age = $2, location = $3, about = $4, currently_into = $5, ask_me_about = $6, accent_theme = $7, show_age = $8, show_location = $9, show_active_status = $10 WHERE id = $11',
      [name, age, location, about, currently_into, ask_me_about, accent_theme, show_age, show_location, show_active_status, userId]
    );

    if (photos) {
      await pool.query('DELETE FROM photos WHERE user_id = $1', [userId]);
      for (let i = 0; i < photos.length; i++) {
        await pool.query('INSERT INTO photos (user_id, url, order_index) VALUES ($1, $2, $3)', [userId, photos[i], i]);
      }
    }

    if (prompts) {
      await pool.query('DELETE FROM prompts WHERE user_id = $1', [userId]);
      for (let i = 0; i < prompts.length; i++) {
        await pool.query('INSERT INTO prompts (user_id, question, answer, order_index) VALUES ($1, $2, $3, $4)', [userId, prompts[i].question, prompts[i].answer, i]);
      }
    }

    if (interests) {
      await pool.query('DELETE FROM interests WHERE user_id = $1', [userId]);
      for (const interest of interests) {
        await pool.query('INSERT INTO interests (user_id, label) VALUES ($1, $2)', [userId, interest]);
      }
    }

    res.json({ success: true });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
};