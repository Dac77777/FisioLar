import React from 'react';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import Home from '../pages/Home';
import Login from '../pages/Login';
import Register from '../pages/Register';
import Evaluation from '../pages/Evaluation';
import Plan from '../pages/Plan';
import Exercise from '../pages/Exercise';
import Progress from '../pages/Progress';
import Gamification from '../pages/Gamification';
import Education from '../pages/Education';
import Profile from '../pages/Profile';
import Settings from '../pages/Settings';

const Routes: React.FC = () => {
    return (
        <Router>
            <Switch>
                <Route path="/" exact component={Home} />
                <Route path="/login" component={Login} />
                <Route path="/register" component={Register} />
                <Route path="/evaluation" component={Evaluation} />
                <Route path="/plan" component={Plan} />
                <Route path="/exercise" component={Exercise} />
                <Route path="/progress" component={Progress} />
                <Route path="/gamification" component={Gamification} />
                <Route path="/education" component={Education} />
                <Route path="/profile" component={Profile} />
                <Route path="/settings" component={Settings} />
            </Switch>
        </Router>
    );
};

export default Routes;