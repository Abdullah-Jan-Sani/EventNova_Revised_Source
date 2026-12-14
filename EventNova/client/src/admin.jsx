import React,{useContext,useEffect,useState} from 'react';
import {Link,Navigate,useNavigate} from 'react-router-dom';
import {Eye,EyeOff,ShieldCheck,UserRound} from 'lucide-react';

export function AdminLogin({api,context}){
  const {U,notify}=useContext(context);
  const navigate=useNavigate();
  const [email,setEmail]=useState('');
  const [password,setPassword]=useState('');
  const [showPassword,setShowPassword]=useState(false);
  const [busy,setBusy]=useState(false);
  const [error,setError]=useState('');

  useEffect(()=>{
    setError('');
  },[email,password]);

  async function submit(event){
    event.preventDefault();
    setError('');
    if(!email.trim())return setError('Enter an administrator email address.');
    if(!password)return setError('Enter your password.');
    setBusy(true);
    try{
      const response=await api.post('/auth/admin/login',{email,password});
      if(response.data.user?.role!=='admin')throw new Error('This account is not authorized as an administrator.');
      sessionStorage.setItem('token',response.data.token);
      U(response.data.user);
      notify('Administrator authenticated');
      navigate('/admin/dashboard',{replace:true});
    }catch(err){
      const message=err.response?.data?.error||(!err.response?'Cannot reach the EventNova server. Check that the backend is running.':err.message);
      setError(message);
    }finally{
      setBusy(false);
    }
  }

  return <div className="admin-auth-shell">
    <section className="admin-auth-card" aria-labelledby="admin-login-title">
      <div className="admin-auth-brand">
        <img className="brand-mark" src="/favicon.svg" alt="EventNova"/>
        <div><strong>EventNova</strong><small>ADMINISTRATION</small></div>
      </div>
      <div className="admin-login-heading">
        <div className="admin-shield"><ShieldCheck size={26}/></div>
        <small>SECURE ADMINISTRATOR ACCESS</small>
        <h1 id="admin-login-title">Admin Portal</h1>
        <p>Secure Administration</p>
      </div>
      <form onSubmit={submit} noValidate>
        <label htmlFor="admin-email">Email
          <input id="admin-email" name="email" type="email" autoComplete="username" value={email} onChange={e=>setEmail(e.target.value)} required placeholder="admin@eventnova.local" disabled={busy}/>
        </label>
        <label htmlFor="admin-password">Password
          <span className="password-field">
            <input id="admin-password" name="password" type={showPassword?'text':'password'} autoComplete="current-password" value={password} onChange={e=>setPassword(e.target.value)} required placeholder="Enter password" disabled={busy}/>
            <button type="button" className="password-toggle" aria-label={showPassword?'Hide password':'Show password'} onClick={()=>setShowPassword(!showPassword)}>
              {showPassword?<EyeOff size={18}/>:<Eye size={18}/>}<span>{showPassword?'Hide':'Show'}</span>
            </button>
          </span>
        </label>
        {error&&<p className="admin-error" role="alert">{error}</p>}
        <button className="admin-signin" type="submit" disabled={busy}>
          {busy?<><span className="admin-spinner" aria-hidden="true"/>Authenticating...</>:<><ShieldCheck size={18}/>Sign In as Administrator</>}
        </button>
        <Link className="admin-back" to="/"><UserRound size={16}/>Back to Homepage</Link>
      </form>
    </section>
  </div>;
}

export function ProtectedAdminRoute({user,loading,children}){
  if(loading)return <div className="admin-loading"><span className="admin-spinner"/>Verifying administrator session...</div>;
  if(!user)return <Navigate to="/admin/login" replace/>;
  if(user.role!=='admin')return <Navigate to="/dashboard" replace/>;
  return children;
}
