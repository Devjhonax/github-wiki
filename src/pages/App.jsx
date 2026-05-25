import { useState } from 'react'
import logo from "../assets/logo-github.png"
import './App.css'
import Input from '../components/Input'
import ItemRepo from '../components/ItemRepo'
import Button from '../components/Button'
import { api } from '../services/api.js'

function App() {
  const [repos, setRepos] = useState([])
  const [currentRepo, setCurrentRepo] = useState('')

  const handleSearchRepo = async ()=> {
    try {
      const {data} = await api.get(`repos/${currentRepo}`);

    if(data.id){
      const existRepo = repos.find(repo => repo.id === data.id)

      if(existRepo){
        return window.alert("Repositório já buscado")
      }
      setRepos(prev => [...prev, data])
      setCurrentRepo('')
      return
    }
    } catch (error) {
      window.alert("Repositório não encontrado.")
    }
  }

  const handleRemoveRepo = (id) => {
    const findRepo = repos.findIndex(repo => repo.id === id)

    const newLi = repos.filter(repo => repo.id !== id)
    setRepos(newLi)
  }

  return (
    <>
    <div className='conteiner'>
      <img className='logo-github' src={logo} alt="Logo do Github" />
      <Input value={currentRepo} onChange={evt => setCurrentRepo(evt.target.value)}/>
      <Button onClick={handleSearchRepo}/>
      {
        repos.map(repo =>  (<ItemRepo key={repo.id} name={repo.name} full_name={repo.full_name} url={repo.html_url} onClick={() => handleRemoveRepo(repo.id)}/>))
      }
    </div>
      
    </>
  )
}

export default App
