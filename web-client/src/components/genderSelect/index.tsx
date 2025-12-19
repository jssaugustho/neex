"use client";

import styles from "./genderSelector.module.css";

// Definindo o tipo para a configuração das opções
type GenderOption = {
  slug: string;
  label: string;
};

type GenderSelectorProps = {
  label: string;
  value: string; // O valor do gênero selecionado
  setValue: (gender: string) => void; // Função para atualizar o valor
  config: GenderOption[]; // Configuração que vai definir as opções
};

export const GenderSelector = ({
  label,
  value,
  setValue,
  config,
  ...rest
}: GenderSelectorProps) => {
  const handleGenderSelection = (gender: string) => {
    setValue(gender); // Atualiza o estado com o gênero selecionado
  };

  return (
    <div className={styles.inputBox}>
      <div className={styles.labelBox}>
        <label htmlFor="gender" className={styles.label}>
          {label}
        </label>
      </div>
      <div className={styles.internalInputBox}>
        {config.map((option) => (
          <button
            key={option.slug}
            type="button"
            className={`${styles.button} ${
              value === option.slug ? styles.selected : ""
            }`} // Verifica se o valor do gênero corresponde
            onClick={() => handleGenderSelection(option.slug)} // Chama a função para atualizar o estado
            {...rest}
          >
            <i
              className={`fi fi-rr-${option.slug}${
                value === option.slug ? "-alt" : ""
              }`}
            ></i>
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
};
