class User < ApplicationRecord
  devise :database_authenticatable, :registerable,
         :recoverable, :rememberable, :validatable
         
  has_many :notes, dependent: :destroy
  
  def public_notes
    notes.public_notes
  end
  
  def private_notes
    notes.private_notes
  end
end