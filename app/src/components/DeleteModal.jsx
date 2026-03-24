export default function DeleteModal({ category, onDelete, onCancel }) {
  if (!category) return null

  return (
    <div className="modal-overlay" onClick={onCancel}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <p className="modal__text">
          Удалить <strong>{category.name}</strong>?
        </p>
        <div className="modal__actions">
          <button className="modal__btn modal__btn--cancel" onClick={onCancel}>Отмена</button>
          <button className="modal__btn modal__btn--delete" onClick={onDelete}>Удалить</button>
        </div>
      </div>
    </div>
  )
}
