// import logo from './logo.svg';
// import './App.css';
import { Routes , Route } from "react-router-dom";
import { Home } from "./components/Home";
import { About } from "./components/About";
import { Navbar } from "./components/Navbar";
import { OrderSummary } from "./components/OrderSummary";
import { NoMatch } from "./components/NoMatch";
import { Products } from "./components/Products";
import { FeaturedProducts } from './components/FeaturedProducts';
import { NewProducts } from "./components/NewProducts";
import {Users} from "./components/Users";
import { Admin } from "./components/Admin";
import { UserDetails } from "./components/UserDetails";
import { Profile } from "./components/Profile";
import { AuthProvider } from "./components/auth";
import { RequireAuth } from "./components/RequireAuth";
import 
function App() {
  return (
    <AuthProvider>
    <Navbar />
    <Routes>
      <Route path='/' element={<Home />} />
        <Route path='/login' element={<Login />} />
        <Route
          path='/profile'
          element={
            <RequireAuth>
              <Profile />
            </RequireAuth>
          }
        />
        <Route
          path='about'
          element={
            <React.Suspense fallback='Loading...'>
              <LazyAbout />
            </React.Suspense>
          }
        />
      <Route path='/' element={<Home />} />
      <Route path='about' element={<About />} />
      <Route path='order-summary' element={<OrderSummary />} />
      <Route path='*' element={<NoMatch />} />
      <Route path='products' element={<Products />}>
      <Route path='featured' element={<FeaturedProducts />} />
      <Route path='new' element={<NewProducts />} />
      </Route>
      <Route path='users' element={<Users />}>
      <Route path=':userId' element={<UserDetails />} />
      <Route path='admin' element={<Admin />} />
      </Route>

    </Routes>
    </AuthProvider>
  )
}

export default App;
