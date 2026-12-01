import { Route, Routes } from 'react-router-dom'
import './App.css'
import Home from './Pages/Home'
import Header from './Components/Header'
import Footer from './Components/Footer'
import Templates from './Pages/Templates'
import CreateInvoice from './Pages/CreateInvoice'
import MyInvoice from './Pages/MyInvoice'
import ViewInvoice from './Pages/ViewInvoice'
import Downloads from './Pages/Downloads'
import EditInvoice from './Pages/EditInvoice'

function App() {

  return (
    <>
    <Header/>
     <Routes>
      <Route path='/' element={<Home/>} /> 
      <Route path='/templates' element={<Templates/>} /> 
      <Route path='/create-invoice' element={<CreateInvoice/>} /> 
      <Route path='/my-invoice' element={<MyInvoice/>} /> 
      <Route path="/view/:id" element={<ViewInvoice />} />
      <Route path='/downloads' element={<Downloads/>} /> 
      <Route path='/edit-invoice/:id' element={<EditInvoice/>}/>
     </Routes>
     <Footer/>
    </>
  )
}

export default App
