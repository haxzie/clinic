import React, { useState, useRef, useCallback } from "react";
import styles from "./EnvSelector.module.scss";
import VariableIcon from "@/components/icons/VariableIcon";
import ArrowUpDownIcon from "@/components/icons/ArrowUpDownIcon";
import CheckIcon from "@/components/icons/CheckIcon";
import { DropDownPortal } from "@/components/base/dropdown/DropDown";
import { useEnvironmentEditor } from "../../../variable-editor/EnvironmentEditor";
import useApiStore from "@/store/api-store/api.store";
import { useShallow } from "zustand/shallow";

export default function EnvSelector() {
  const [isOpen, setIsOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const { open: openEditor } = useEnvironmentEditor();

  const { environments, activeEnvironmentId, setActiveEnvironment } =
    useApiStore(
      useShallow(
        ({ environments, activeEnvironmentId, setActiveEnvironment }) => ({
          environments,
          activeEnvironmentId,
          setActiveEnvironment,
        })
      )
    );

  const activeEnvironment = environments[activeEnvironmentId];

  const handleSelectEnv = useCallback(
    (envId: string) => {
      setActiveEnvironment(envId);
      setIsOpen(false);
    },
    [setActiveEnvironment]
  );

  const handleEditVariables = useCallback(() => {
    setIsOpen(false);
    openEditor();
  }, [openEditor]);

  const envList = Object.values(environments);

  return (
    <>
      <button
        ref={buttonRef}
        className={styles.envButton}
        onClick={() => setIsOpen(!isOpen)}
      >
        <VariableIcon size={18} />
        <span>{activeEnvironment?.name || "Environment"}</span>
        <ArrowUpDownIcon size={20} />
      </button>

      {isOpen && (
        <DropDownPortal
          parentRef={buttonRef}
          onClickOutside={() => setIsOpen(false)}
        >
          <div className={styles.envDropdown}>
            <div className={styles.envList}>
              {envList.map((env) => (
                <div
                  key={env.id}
                  className={`${styles.envOption} ${
                    activeEnvironmentId === env.id ? styles.active : ""
                  }`}
                  onClick={() => handleSelectEnv(env.id)}
                >
                  <span className={styles.envName}>{env.name}</span>
                  {activeEnvironmentId === env.id && (
                    <CheckIcon size={16} color="var(--color-success)" />
                  )}
                </div>
              ))}
            </div>
            <div className={styles.divider} />
            <button
              className={styles.editButton}
              onClick={handleEditVariables}
            >
              <VariableIcon size={16} />
              <span>Edit Variables</span>
            </button>
          </div>
        </DropDownPortal>
      )}
    </>
  );
}
