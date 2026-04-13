import React from "react";
import styles from "./TopBar.module.scss";
import Tabs from "./tabs/Tabs";
import EnvSelector from "./env-selector/EnvSelector";

export default function TopBar() {
  return (
    <div className={styles.topBar}>
      <Tabs />

      <div className={styles.options}>
        <EnvSelector />
      </div>
    </div>
  );
}
