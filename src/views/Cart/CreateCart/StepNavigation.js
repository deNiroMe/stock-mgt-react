import React from 'react'
import PropTypes from 'prop-types'
import { Button } from 'reactstrap'
import { ArrowLeft, ArrowRight } from 'react-feather'
import { useTranslation } from 'react-i18next'
import { useDispatch } from 'react-redux'
import { setCurrentStep } from '../store'

const StepNavigation = ({
  stepper,
  step,
  itemsLength,
  clientSelected
}) => {
  const { t } = useTranslation()
  const dispatch = useDispatch()

  // Step logic:
  // 0: ItemsList, 1: AddClient, 2: CompleteCart
  const isFirst = step === 0
  const isSecond = step === 1
  const isThird = step === 2

  const handlePrev = () => {
    if (stepper && stepper.previous) stepper.previous()
    dispatch(setCurrentStep(Math.max(0, step - 1)))
  }
  const handleNext = () => {
    if (stepper && stepper.next) stepper.next()
    dispatch(setCurrentStep(Math.min(2, step + 1)))
  }

  return (
    <div className='d-flex justify-content-between mb-3'>
      <Button
        color='secondary'
        className='btn-prev'
        outline
        onClick={handlePrev}
        disabled={isFirst}
      >
        <ArrowLeft size={14} className='align-middle me-sm-25 me-0' />
        <span className='align-middle d-sm-inline-block d-none'>{t('app.buttons.previous')}</span>
      </Button>
      {(!isThird) && (
        <Button
          color='primary'
          className='btn-next'
          onClick={handleNext}
          disabled={
            (isFirst && itemsLength === 0) ||
            (isSecond && !clientSelected)
          }
        >
          <span className='align-middle d-sm-inline-block d-none'>{t('app.buttons.next')}</span>
          <ArrowRight size={14} className='align-middle ms-sm-25 ms-0' />
        </Button>
      )}
    </div>
  )
}

StepNavigation.propTypes = {
  stepper: PropTypes.object,
  step: PropTypes.number.isRequired,
  itemsLength: PropTypes.number,
  clientSelected: PropTypes.bool
}

export default StepNavigation
