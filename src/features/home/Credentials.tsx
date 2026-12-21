import { useT } from '../../i18n/hooks'
import styles from './Credentials.module.css'
import { CREDENTIALS } from './data'

/** Blue strip of four headline figures under the hero. */
export default function Credentials() {
  const t = useT()
  return (
    <div className={styles.creds}>
      <div className={styles.credsRow}>
        {CREDENTIALS.map(({ id, num }) => (
          <div key={id} className={styles.cred}>
            <div className={styles.num}>{num}</div>
            <p>{t(`home.creds.${id}`)}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
