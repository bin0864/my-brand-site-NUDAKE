import { useTranslation } from 'react-i18next'
import { image } from '../../data/assets'
import Button from '../common/Button'

export default function Campaign() {
  const { t } = useTranslation()

  const backgroundImage = image(
    'campaign-beyond-the-ordinary.png'
  )

  return (
    <section
      className="campaign"
      data-theme="dark"
      style={{
        backgroundImage: `url("${backgroundImage}")`
      }}
    >
      <div className="inner campaign-inner">

        <div className="campaign-copy">

          <h2>{t('campaign.title')}</h2>

          <p>{t('campaign.desc')}</p>

          <div className="campaign-actions">

            <Button href="#projects">
              {t('campaign.projects')} ↗
            </Button>

            <Button href="#teahouse">
              {t('campaign.tea')} ↗
            </Button>

          </div>

        </div>

        <div className="campaign-meta">

          <span>{t('campaign.tag')}</span>

          <span>{t('campaign.brand')}</span>

        </div>

      </div>
    </section>
  )
}