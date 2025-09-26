import api from '../../services/api'
import { useEffect, useState } from 'react'
import Button from '../../components/Button'
import TopBackground from '../../components/TopBackground'
import { ContainerUsers, CardUsers, TrashIcon, AvatarUser } from './styles.js'
import Trash from '../../assets/trash.svg'
import { Container } from '../../components/Container/styles.js'
import { Title } from '../../components/Title/styles.js'
import { useNavigate } from 'react-router-dom'



function ListUsers() {
    const [users, setUsers] = useState([])

    const navigate = useNavigate()

    useEffect(() => {

        async function getUsers() {
            const { data } = await api.get('/usuarios-reatc')

            setUsers(data)
        }
        getUsers()
    }, [])

    async function deleteUser(id) {
        await api.delete(`/usuarios-reatc/${id}`)

        const updatedUsers = users.filter(user => user.id !== id)

        setUsers(updatedUsers)

        alert('Usuário deletado com sucesso!')
    }

    return (
        <Container style={{ height: '100%', width: '100%'}}>
            <TopBackground />
            <Title style={{ margin: '32px' }}>
                Listagem de Usuários</Title>

            <ContainerUsers>
                {users.map((user) => (
                    <CardUsers key={user.id}>
                        <AvatarUser src={`https://avatar.iran.liara.run/public?username=${user.id}`} />
                        <div>
                            <h3>{user.name}</h3>
                            <p>{user.email}</p>
                            <p>{user.telefone}</p>
                        </div>
                        <TrashIcon src={Trash} alt='icone-lixo' onClick={() => deleteUser(user.id)} />
                    </CardUsers>
                ))}
            </ContainerUsers>

            <Button type='button' onClick={() => { navigate('/') }}>Voltar</Button>
        </Container>
    )
}

export default ListUsers