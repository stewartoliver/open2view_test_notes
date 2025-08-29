class Note < ApplicationRecord
  belongs_to :user
  
  validates :title, presence: true
  validates :content, presence: true
  
  scope :public_notes, -> { where(public: true) }
  scope :private_notes, -> { where(public: false) }
  
  def public?
    public == true
  end
end