import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './index.css'
import App from './components/App.jsx'
import HomePage from "./components/HomePage.jsx";
import AddAuthor from './components/author/AddAuthor.jsx';
import AddOpus from './components/opus/AddOpus.jsx';
import Opus from './components/opus/Opus.jsx';
import Study from './components/project/Study.jsx';
import Register from './components/account/Register.jsx';
import Login from './components/account/Login.jsx';
import Dashboard from './components/account/Dashboard.jsx';
import AddVocab from './components/vocab/AddVocab.jsx';
import AddProject from './components/project/AddProject.jsx';
import AddComment from './components/comment/AddComment.jsx';
import Vocab from './components/vocab/Vocab.jsx'
import Projects from './components/project/Projects.jsx'

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<App />}>
                    <Route index element={<HomePage />} />
                    <Route path='account'>
                        <Route index element={<Dashboard/>} />
                        <Route path="register" element={<Register />} />
                        <Route path="login" element={<Login />} />
                    </Route>
                    <Route path="author">
                        <Route path="add" element={<AddAuthor />} />
                    </Route>
                    <Route path="work">
                        <Route path=":workId" element={<Opus />} />
                        <Route path="add" element={<AddOpus />} />
                    </Route>
                    <Route path="study" >
                        <Route index element={<Projects />} />
                        <Route path=":workId" element={<Study />} />
                        <Route path="add/:workId" element={<AddProject />} />
                    </Route>
                    <Route path="vocab">
                        <Route index element={<Vocab/>}/>
                        <Route path="add/:lineId" element={<AddVocab />} />
                    </Route>
                    <Route path="comments">
                        <Route path="add/:lineId" element={<AddComment/>}/>
                    </Route>
                </Route>
            </Routes>
        </BrowserRouter>
    </StrictMode>,
)
