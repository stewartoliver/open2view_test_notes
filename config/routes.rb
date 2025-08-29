Rails.application.routes.draw do
  devise_for :users
  
  root "notes#index"
  
  get 'my_notes', to: 'notes#my_notes'
  resources :notes
end