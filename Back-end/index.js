const express = require('express');
const cors = require('cors');
const { randomUUID } = require('crypto');
const { readDB, writeDB } = require('./db');
const bcrypt = require('bcryptjs');
const { write } = require('fs');

const app = express();
app.use(cors());
app.use(express.json());

const saltRounds = 10

app.post('/workschedule', async (req, res) => {
    try {
        const { user_id, shift_start, shift_end, break_start, break_end } = req.body

        function timeToMinutes(timeStr) {
            const [hours, minutes] = timeStr.split(':').map(Number);
            return (hours * 60) + minutes;
        }

        const startM = timeToMinutes(shift_start);
        const endM = timeToMinutes(shift_end);
        const breakStartM = timeToMinutes(break_start);
        const breakEndM = timeToMinutes(break_end);

        const totalWorkMinutes = (endM - startM) - (breakEndM - breakStartM);

        const workload = totalWorkMinutes / 60;

        const data = await readDB();

        const schedule = { user_id, shift_start, shift_end, break_start, break_end, workload }

        data.work_schedule.push(schedule)

        await writeDB(data)

        res.status(201).json({ message: 'Jornada atribuída com sucesso' })
    } catch (err) {
        console.error(err)
        res.status(500).json({ message: 'Erro ao cadastrar jornada' });
    }
})

app.get('/workschedule', async (req, res) => {
    try {
        const data = await readDB()
        res.status(200).json(data.work_schedule)
    } catch (err) {
        console.error(err)
        res.status(500).json({ message: 'Erro ao ler jornadas' })
    }
})

app.post('/punch', async (req, res) => {
    try { } catch (err) { }
})

app.get('/punch', async (req, res) => {
    try { } catch (err) { }
})

app.post('/workhours', async (req, res) => {
    try { } catch (err) { }
})

app.get('/workhours', async (req, res) => {
    try { } catch (err) { }
})

app.get('/companies', async (req, res) => {
    try {
        const data = await readDB()
        res.status(200).json(data.companies)
    } catch (err) {
        console.error(err)
        res.status(500).json({ message: 'Erro ao ler empresas' })
    }
})

app.post('/companies', async (req, res) => {
    try {
        const { company_name, cnpj } = req.body

        if (!company_name || !cnpj) {
            return res.status(400).json({ message: 'Nome da empresa e CNPJ são obrigatórios' })
        }

        const data = await readDB();

        if ((data.companies || []).some(c => c.company_name === company_name)) {
            return res.status(409).json({ message: 'Empresa já cadastrada' })
        }

        const company = { id: randomUUID(), company_name, cnpj }
        data.companies.push(company)

        await writeDB(data)

        res.status(201).json({ message: 'Empresa criada com sucesso', company: company })
    } catch (err) {
        console.error(err)
        res.status(500).json({ message: 'Erro ao criar empresa' });
    }
})

app.get('/users', async (req, res) => {
    try {
        const data = await readDB()
        res.status(200).json(data.users)
    } catch (err) {
        console.error(err)
        res.status(500).json({ message: 'Erro ao ler usuários' })
    }
});

app.post('/users', async (req, res) => {
    try {
        const { name, email, password, cnpj } = req.body

        if (!name || !email || !password || !cnpj) {
            return res.status(400).json({ message: 'Todos os campos são obrigatórios' })
        }

        const data = await readDB();

        if ((data.users || []).some(u => u.email === email)) {
            return res.status(409).json({ message: 'E-mail já cadastrado' })
        }

        const hashedPassword = await bcrypt.hash(password, saltRounds)

        const user = { id: randomUUID(), name, email, hashedPassword, roles: ['regular'], cnpj }
        data.users.push(user)

        await writeDB(data)

        const { hashedPassword: _, ...safeUser } = user
        res.status(201).json({ message: 'Usuário criado com sucesso', user: safeUser })
    } catch (err) {
        console.error(err)
        res.status(500).json({ message: 'Erro ao criar usuário' });
    }
});

app.get('/users/:id', async (req, res) => {
    try {
        const data = await readDB();
        const userFound = data.users.find(u => u.id === req.params.id);

        if (!userFound) {
            return res.status(404).json({ message: 'Usuário não encontrado' });
        }

        const { hashedPassword: _, ...safeUser } = userFound;
        res.status(200).json({ user: safeUser });
    } catch (err) {
        res.status(500).json({ message: 'Erro ao buscar usuário' });
    }
});

app.post('/users/login', async (req, res) => {
    try {
        const { email, password } = req.body
        const data = await readDB()

        const userFound = data.users.find(u => u.email === email);

        if (!userFound) {
            return res.status(404).json({ message: 'E-mail ou senha incorretos' })
        }

        const isPasswordValid = await bcrypt.compare(password, userFound.hashedPassword);

        if (!isPasswordValid) {
            return res.status(404).json({ message: 'E-mail ou senha incorretos' })
        }

        const { hashedPassword: _, ...safeUser } = userFound;
        res.status(200).json({ message: 'Logado', user: safeUser })
    } catch (err) {
        console.error(err)
        res.status(500).json({ message: 'Erro no login' })
    }
});

app.listen(3000, () => console.log('Servidor rodando em http://localhost:3000'))