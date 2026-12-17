import { useState } from 'react';
import {
  Check,
  ChevronDown,
  ChevronRight,
  Copy,
  Info,
  Plus,
  Trash2,
} from 'lucide-react';

interface EnvironmentVariable {
  id: number;
  key: string;
  value: string;
}

interface SettingFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  copied: boolean;
  onCopy: () => void;
}

const SettingField = ({
  label,
  value,
  onChange,
  copied,
  onCopy,
}: SettingFieldProps) => (
  <div>
    <div className="mb-3 flex items-center gap-2">
      <label className="text-sm font-medium text-[#c7c7c7]">{label}</label>
      <Info
        aria-label={`${label} information`}
        className="h-3.5 w-3.5 text-[#696b69]"
      />
    </div>
    <div className="flex items-center gap-3 rounded-lg border border-[#2d2f2d] bg-[#191b19] px-3 py-2.5">
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="min-w-0 flex-1 bg-transparent text-sm text-[#d8d8d8] outline-none placeholder:text-[#5d605d]"
        aria-label={label}
      />
      <button
        type="button"
        onClick={onCopy}
        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#f2f2f2] text-[#171817] transition-colors hover:bg-white"
        aria-label={`Copy ${label}`}
      >
        {copied ? <Check className="h-4 w-4" /> : <Copy className="h-3.5 w-3.5" />}
      </button>
    </div>
  </div>
);

export const SettingsPage = () => {
  const [buildCommand, setBuildCommand] = useState('npm run build');
  const [outputDirectory, setOutputDirectory] = useState('dist');
  const [installCommand, setInstallCommand] = useState(
    'yarn install | npm install | pnpm install | bun install'
  );
  const [environmentOpen, setEnvironmentOpen] = useState(false);
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [copyError, setCopyError] = useState('');
  const [environmentVariables, setEnvironmentVariables] = useState<
    EnvironmentVariable[]
  >([{ id: 1, key: '', value: '' }]);

  const copyValue = async (field: string, value: string) => {
    setCopyError('');

    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
    } catch {
      setCopyError(`Could not copy ${field.toLowerCase()}.`);
    }
  };

  const updateEnvironmentVariable = (
    id: number,
    property: 'key' | 'value',
    nextValue: string
  ) => {
    setEnvironmentVariables((variables) =>
      variables.map((variable) =>
        variable.id === id ? { ...variable, [property]: nextValue } : variable
      )
    );
  };

  const addEnvironmentVariable = () => {
    setEnvironmentVariables((variables) => [
      ...variables,
      { id: Date.now(), key: '', value: '' },
    ]);
  };

  const removeEnvironmentVariable = (id: number) => {
    setEnvironmentVariables((variables) =>
      variables.filter((variable) => variable.id !== id)
    );
  };

  return (
    <div className="min-h-full py-2">
      <section className="mx-auto max-w-5xl overflow-hidden rounded-xl border border-[#292b29] bg-[#111211] shadow-2xl shadow-black/20">
        <div className="px-7 py-7 sm:px-8">
          <h1 className="mb-8 text-xl font-semibold text-[#ededed]">
            Build and Output Settings
          </h1>

          <div className="space-y-7">
            <SettingField
              label="Build Command"
              value={buildCommand}
              onChange={setBuildCommand}
              copied={copiedField === 'Build Command'}
              onCopy={() => copyValue('Build Command', buildCommand)}
            />

            <SettingField
              label="Output Directory"
              value={outputDirectory}
              onChange={setOutputDirectory}
              copied={copiedField === 'Output Directory'}
              onCopy={() => copyValue('Output Directory', outputDirectory)}
            />

            <SettingField
              label="Install Command"
              value={installCommand}
              onChange={setInstallCommand}
              copied={copiedField === 'Install Command'}
              onCopy={() => copyValue('Install Command', installCommand)}
            />
          </div>

          {copyError && (
            <p role="alert" className="mt-4 text-sm text-red-400">
              {copyError}
            </p>
          )}
        </div>

        <div className="border-t border-[#292b29]">
          <button
            type="button"
            onClick={() => setEnvironmentOpen((open) => !open)}
            className="flex w-full items-center gap-3 px-7 py-6 text-left text-base font-semibold text-[#ededed] transition-colors hover:bg-[#171817] sm:px-8"
            aria-expanded={environmentOpen}
          >
            {environmentOpen ? (
              <ChevronDown className="h-4 w-4 text-[#8b8d8b]" />
            ) : (
              <ChevronRight className="h-4 w-4 text-[#8b8d8b]" />
            )}
            Environment Variables
          </button>

          {environmentOpen && (
            <div className="border-t border-[#292b29] px-7 py-6 sm:px-8">
              <div className="space-y-3">
                {environmentVariables.map((variable) => (
                  <div key={variable.id} className="flex gap-3">
                    <input
                      value={variable.key}
                      onChange={(event) =>
                        updateEnvironmentVariable(
                          variable.id,
                          'key',
                          event.target.value
                        )
                      }
                      placeholder="KEY"
                      aria-label="Environment variable key"
                      className="w-1/3 rounded-lg border border-[#2d2f2d] bg-[#191b19] px-3 py-2.5 text-sm text-[#d8d8d8] outline-none placeholder:text-[#5d605d] focus:border-[#5f6260]"
                    />
                    <input
                      value={variable.value}
                      onChange={(event) =>
                        updateEnvironmentVariable(
                          variable.id,
                          'value',
                          event.target.value
                        )
                      }
                      placeholder="Value"
                      aria-label="Environment variable value"
                      className="min-w-0 flex-1 rounded-lg border border-[#2d2f2d] bg-[#191b19] px-3 py-2.5 text-sm text-[#d8d8d8] outline-none placeholder:text-[#5d605d] focus:border-[#5f6260]"
                    />
                    <button
                      type="button"
                      onClick={() => removeEnvironmentVariable(variable.id)}
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-[#777977] transition-colors hover:bg-[#242624] hover:text-red-400"
                      aria-label="Remove environment variable"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={addEnvironmentVariable}
                className="mt-4 inline-flex items-center gap-2 rounded-lg border border-[#353735] px-3 py-2 text-sm text-[#d7d7d7] transition-colors hover:bg-[#242624]"
              >
                <Plus className="h-4 w-4" />
                Add variable
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
