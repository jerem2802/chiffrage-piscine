
import type { TypeFond } from '../../types/bassin';
import { TYPE_FOND_LABELS } from '../../types/bassin';
import { useBassin } from '../../hooks/useBassin';
import { BassinResults } from './BassinResults';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';

export function BassinCalculator() {
  const { dimensions, updateDimension, calculer, surfaces, reset } = useBassin();

  const fondOptions: TypeFond[] = ['plat', 'pente_douce', 'pointe_diamant'];

  return (
    <Card title="Calcul bassin" className="bassin-card">
      <div className="bassin-form">
        <div className="bassin-inputs">
          <Input
            label="Longueur"
            type="number"
            min={0}
            step={0.1}
            suffix="m"
            value={dimensions.longueur || ''}
            onChange={(e) => updateDimension('longueur', parseFloat(e.target.value) || 0)}
          />
          <Input
            label="Largeur"
            type="number"
            min={0}
            step={0.1}
            suffix="m"
            value={dimensions.largeur || ''}
            onChange={(e) => updateDimension('largeur', parseFloat(e.target.value) || 0)}
          />
          <Input
            label="Prof. mini"
            type="number"
            min={0}
            step={0.05}
            suffix="m"
            value={dimensions.profondeurMini || ''}
            onChange={(e) =>
              updateDimension('profondeurMini', parseFloat(e.target.value) || 0)
            }
          />
          <Input
            label="Prof. maxi"
            type="number"
            min={0}
            step={0.05}
            suffix="m"
            value={dimensions.profondeurMaxi || ''}
            onChange={(e) =>
              updateDimension('profondeurMaxi', parseFloat(e.target.value) || 0)
            }
          />
          <div className="input-group">
            <label className="input-label">Type de fond</label>
            <select
              className="input-field"
              value={dimensions.typeFond}
              onChange={(e) => updateDimension('typeFond', e.target.value as TypeFond)}
            >
              {fondOptions.map((f) => (
                <option key={f} value={f}>
                  {TYPE_FOND_LABELS[f]}
                </option>
              ))}
            </select>
          </div>
          <Input
            label="Majoration"
            type="number"
            min={0}
            max={50}
            step={1}
            suffix="%"
            value={dimensions.securitePct}
            onChange={(e) =>
              updateDimension('securitePct', parseFloat(e.target.value) || 0)
            }
          />
        </div>

        <div className="bassin-actions">
          <Button onClick={calculer}>Calculer</Button>
          <Button variant="ghost" size="sm" onClick={reset}>
            Réinitialiser
          </Button>
        </div>
      </div>

      {surfaces && (
        <BassinResults surfaces={surfaces} securitePct={dimensions.securitePct} />
      )}
    </Card>
  );
}
