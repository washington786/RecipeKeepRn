/* eslint-disable prettier/prettier */
import React from 'react';
import { store } from './src/store';
import Main from './src/Main';
import { Provider } from 'react-redux';

const App = () => {
  return (
    <Provider store={store}>
      <Main />
    </Provider>
  );
};

export default App;
