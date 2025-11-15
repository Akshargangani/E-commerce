import React from 'react';
import { BrowserRouter as Router, Route, Switch, Redirect } from 'react-router-dom';
import Login from './components/Login';
import Signup from './components/Signup';
import ForgotPassword from './components/ForgotPassword';
import Contact from './components/Contact';
import Header from './components/Header';
import Home from './pages/Home';
import Collection from './pages/Collection';
import About from './pages/About';
import Cart from './pages/Cart';
import Orders from './pages/Orders';
import Checkout from './pages/Checkout';
import ProductDetail from './pages/ProductDetail';
import './App.css';

const isAuthenticated = () => {
  try {
    return localStorage.getItem('isAuthenticated') === 'true';
  } catch (e) {
    return false;
  }
};

const PrivateRoute = ({ component: Component, ...rest }) => (
  <Route
    {...rest}
    render={(props) =>
      isAuthenticated() ? (
        <>
          <Header />
          <Component {...props} />
        </>
      ) : (
        <Redirect to="/login" />
      )
    }
  />
);

function App() {
  return (
    <Router>
      <div className="App">
        <Switch>
          <PrivateRoute exact path="/" component={Home} />
          <PrivateRoute path="/collection" component={Collection} />
          <PrivateRoute path="/about" component={About} />
          <PrivateRoute path="/contact" component={Contact} />
          <PrivateRoute path="/cart" component={Cart} />
          <PrivateRoute path="/orders" component={Orders} />
          <PrivateRoute path="/checkout" component={Checkout} />
          <PrivateRoute path="/product/:id" component={ProductDetail} />
          <Route path="/login" component={Login} />
          <Route path="/signup" component={Signup} />
          <Route path="/forgot-password" component={ForgotPassword} />
        </Switch>
      </div>
    </Router>
  );
}

export default App;
