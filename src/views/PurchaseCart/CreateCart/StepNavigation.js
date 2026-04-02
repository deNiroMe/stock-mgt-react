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
  supplierSelected
}) => {
  const { t } = useTranslation()
  const dispatch = useDispatch()

  // 4 steps: 0 AddItems | 1 AddSupplier | 2 CompleteCart | 3 PurchaseSummary
  const isFirst  = step === 0
  const isSecond = step === 1
  // Steps 2 (CompleteCart) and 3 (PurchaseSummary) own their own forward navigation
  const showNext = isFirst || isSecond
  // PurchaseSummary renders its own Prev + Submit buttons — hide this bar entirely
  if (step === 3) return null

  const handlePrev = () => {
    if (stepper && stepper.previous) stepper.previous()
    dispatch(setCurrentStep(Math.max(0, step - 1)))
  }

  const handleNext = () => {
    if (stepper && stepper.next) stepper.next()
    dispatch(setCurrentStep(Math.min(3, step + 1)))
  }

  let nextHint = null
  if (isFirst && itemsLength === 0) {
    nextHint = t('cart.purchase.steps.hint.select_products')
  } else if (isSecond && !supplierSelected) {
    nextHint = t('cart.purchase.steps.hint.select_supplier')
  }

  return (
    <div className='d-flex justify-content-between mb-3 align-items-start px-1'>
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

      {showNext && (
        <div className='text-end'>
          <Button
            color='primary'
            className='btn-next'
            onClick={handleNext}
            disabled={!!nextHint}
          >
            <span className='align-middle d-sm-inline-block d-none'>{t('app.buttons.next')}</span>
            <ArrowRight size={14} className='align-middle ms-sm-25 ms-0' />
          </Button>
          {nextHint && (
            <small className='text-danger d-block mt-25'>{nextHint}</small>
          )}
        </div>
      )}
    </div>
  )
}

StepNavigation.propTypes = {
  stepper: PropTypes.object,
  step: PropTypes.number.isRequired,
  itemsLength: PropTypes.number,
  supplierSelected: PropTypes.bool
}

export default StepNavigation
