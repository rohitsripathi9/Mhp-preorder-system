import React, { Suspense, lazy } from 'react';
import './Header.css';
import MyComponent from './MyComponent';

const Header3D = lazy(() => import('./Header3D'));

const Header = () => {
  return (
    <div className='header'>
      {/* Other Header Contents */}
      <div className="header-contents">
        <MyComponent />
        {/* Add the class here */}
        <button className="view-menu-btn">
  <a href="#explore-menu" style={{}}>
    View Menu
  </a>
</button>
      </div>

      {/* 3D Model Canvas */}
      <div className='header-3d-model'>
        <Suspense fallback={null}>
          <Header3D />
        </Suspense>
      </div>
    </div>
  );
};

export default Header;
