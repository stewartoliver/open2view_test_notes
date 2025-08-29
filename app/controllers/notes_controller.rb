class NotesController < ApplicationController
  before_action :authenticate_user!, only: [:new, :create, :edit, :update, :destroy]
  before_action :set_note, only: [:show, :edit, :update, :destroy]
  before_action :ensure_owner!, only: [:edit, :update, :destroy]

  def index
    @public_notes = Note.public_notes.order(created_at: :desc)
  end

  def show
    unless @note.public? || (user_signed_in? && @note.user == current_user)
      redirect_to notes_path, alert: 'Note not found or access denied.'
    end
  end

  def new
    @note = current_user.notes.build
  end

  def create
    @note = current_user.notes.build(note_params)
    if @note.save
      respond_to do |format|
        format.html { redirect_to @note, notice: 'Note was successfully created.' }
        format.json { render json: { success: true, redirect_url: note_path(@note) } }
      end
    else
      respond_to do |format|
        format.html { render :new, status: :unprocessable_entity }
        format.json { render json: { success: false, errors: @note.errors.full_messages }, status: :unprocessable_entity }
      end
    end
  end

  def edit
  end

  def update
    if @note.update(note_params)
      respond_to do |format|
        format.html { redirect_to @note, notice: 'Note was successfully updated.' }
        format.json { render json: { success: true, redirect_url: note_path(@note) } }
      end
    else
      respond_to do |format|
        format.html { render :edit, status: :unprocessable_entity }
        format.json { render json: { success: false, errors: @note.errors.full_messages }, status: :unprocessable_entity }
      end
    end
  end

  def destroy
    @note.destroy
    redirect_to notes_path, notice: 'Note was successfully deleted.'
  end

  def my_notes
    authenticate_user!
    @notes = current_user.notes.order(created_at: :desc)
  end

  private

  def set_note
    @note = Note.find(params[:id])
  end

  def ensure_owner!
    unless @note.user == current_user
      redirect_to notes_path, alert: 'You can only edit your own notes.'
    end
  end

  def note_params
    params.require(:note).permit(:title, :content, :public)
  end
end