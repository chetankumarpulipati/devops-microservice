const express = require('express');
const router = express.Router();
const auth = require('../src/auth');
const { pool } = require('../src/auth');
// router.use(auth.authenticateToken);

router.post('/', auth.authenticateToken, async (req, res) => {
    try {
        const { first_name, last_name, date_of_birth, gender, contact_number, address } = req.body;

        const newPatient = await pool.query(
            'INSERT INTO patients (user_id, first_name, last_name, date_of_birth, gender, contact_number, address) VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *',
            [req.user.userId, first_name, last_name, date_of_birth, gender, contact_number, address]
        );
        res.status(201).json(newPatient.rows[0]);

    } catch (error) {
        console.error('Error creating patient:', error);
        res.status(500).json({error:"Failed to create patient"})
    }
});

router.get('/:id', auth.authenticateToken, async (req, res) => {
    try{
        const patient = await pool.query('SELECT * FROM patients WHERE id = $1', [req.params.id]);
        if(patient.rows.length === 0){
            return res.status(404).json({error:"Patient not found"})
        }
        if (req.user.role !== 'admin' && req.user.userId !== patient.rows[0].user_id) {
            return res.status(403).json({ error: 'Unauthorized to access this patient' });
        }


        res.json(patient.rows[0]);


    }catch(error){
        console.error('Error fetching patient:', error);
        res.status(500).json({error:"Failed to fetch patient"})
    }
});

router.put('/:id', auth.authenticateToken, async (req, res) => {
    try {
        const { first_name, last_name, date_of_birth, gender, contact_number, address } = req.body;
        const patient = await pool.query('SELECT * FROM patients WHERE id = $1', [req.params.id]);
        if(patient.rows.length === 0){
            return res.status(404).json({error:"Patient not found"})
        }

        if (req.user.role !== 'admin' && req.user.userId !== patient.rows[0].user_id) {
            return res.status(403).json({ error: 'Unauthorized to access this patient' });
        }

        const updatedPatient = await pool.query(
            'UPDATE patients SET first_name = $1, last_name = $2, date_of_birth = $3, gender = $4, contact_number = $5, address = $6 WHERE id = $7 RETURNING *',
            [first_name, last_name, date_of_birth, gender, contact_number, address, req.params.id]
        );

        res.json(updatedPatient.rows[0]);

    } catch (error) {
        console.error('Error updating patient:', error);
        res.status(500).json({error:"Failed to update patient"})
    }
});

router.patch('/:id', auth.authenticateToken, async (req, res) => {
    try {
        const patient = await pool.query('SELECT * FROM patients WHERE id = $1', [req.params.id]);
        if (patient.rows.length === 0) {
            return res.status(404).json({error: "Patient not found"});
        }

        if (req.user.role !== 'admin' && req.user.userId !== patient.rows[0].user_id) {
            return res.status(403).json({error: 'Unauthorized to access this patient'});
        }

        const updates = {};
        const allowedFields = ['first_name', 'last_name', 'date_of_birth', 'gender', 'contact_number', 'address'];

        allowedFields.forEach(field => {
            if (req.body[field] !== undefined) {
                updates[field] = req.body[field];
            }
        });

        const fields = Object.keys(updates);
        if (fields.length === 0) {
            return res.status(400).json({error: "No valid fields to update"});
        }

        const setClause = fields.map((field, i) => `${field} = $${i + 1}`).join(', ');
        const values = fields.map(field => updates[field]);
        values.push(req.params.id);

        const query = `UPDATE patients SET ${setClause} WHERE id = $${values.length} RETURNING *`;
        const updatedPatient = await pool.query(query, values);

        res.json(updatedPatient.rows[0]);
    } catch (error) {
        console.error('Error patching patient:', error);
        res.status(500).json({error: "Failed to update patient"});
    }
});

router.delete('/:id', auth.authenticateToken, async (req, res) => {
    try{

        const patient = await pool.query('SELECT * FROM patients WHERE id = $1', [req.params.id]);
        if(patient.rows.length === 0){
            return res.status(404).json({error:"Patient not found"})
        }

        if (req.user.role !== 'admin' && req.user.userId !== patient.rows[0].user_id) {
            return res.status(403).json({ error: 'Unauthorized to access this patient' });
        }



        const deletedPatient = await pool.query('DELETE FROM patients WHERE id = $1 RETURNING *', [req.params.id]);


        res.json({message:"Deleted successfully"});

    }catch(error){
        console.error('Error deleting patient:', error);
        res.status(500).json({error:"Failed to delete patient"})
    }
});


module.exports = router;