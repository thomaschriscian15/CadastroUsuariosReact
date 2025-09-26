import { useRef } from 'react'
import api from '../../services/api.js'
import {  ContainerInputs, Form, Input, InputLabel  } from './styles.js';
import { useNavigate } from 'react-router-dom';

import  Button  from '../../components/Button';
import TopBackground from '../../components/TopBackground';
import { Container } from '../../components/Container/styles.js';
import { Title } from '../../components/Title/styles.js';


function Home() {
  const inputName = useRef()
  const inputTelefone = useRef()
  const inputEmail = useRef()

  const navigate = useNavigate()

  async function registerNewUser() {

    const data = await api.post('/usuarios-reatc', {
      name: inputName.current.value,
      email: inputEmail.current.value,
      telefone: inputTelefone.current.value
    })
    console.log(data)
    alert('Usuário cadastrado com sucesso!')
    inputName.current.value = ''
    inputEmail.current.value = ''
    inputTelefone.current.value = ''
  }

  return (

    <Container theme={"primary"}>
      <TopBackground />

      <Form>
        <Title>Cadastrar Usúario </Title>

        <ContainerInputs>
          <div>
            <InputLabel>Nome<span> *</span></InputLabel>
            <Input type='text' placeholder='Nome do usuário' ref={inputName} />

          </div>

          <div>
            <InputLabel>Telefone<span> *</span></InputLabel>
            <Input type='number' placeholder='Idade do usuário' ref={inputTelefone} />
          </div>
        </ContainerInputs>

        <div style={{ width: '100%' }}>
          <InputLabel>E-mail<span> *</span></InputLabel>
          <Input type='text' placeholder='Email do usuário' ref={inputEmail} />
        </div>



        <Button type='button' onClick={registerNewUser} theme="primary">Cadastrar Usuário</Button>
      </Form>

      <Button type='button' onClick={() =>navigate('/ListaUsuarios')} >Lista de Usuário</Button>

    </Container >
  )
}

export default Home
