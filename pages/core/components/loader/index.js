import React from 'react';
import Image from 'next/image';
import styles from './index.module.css';

const Loader = () => {
  return (
    <div className={styles.preloader}>
      <Image src="/loader.gif" alt="spinner" width={200} height={200} />
    </div>
  );
};

export default Loader;
