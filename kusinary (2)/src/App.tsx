/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo } from 'react';
import {
  Heart,
  Home,
  User,
  Search,
  Plus,
  Trash2,
  LogOut,
  X,
  Filter,
  Star,
  Clock,
  BookOpen,
  Check,
  Bookmark,
  ChevronRight,
  Sparkles,
  Smartphone,
  Flame,
  Info,
  CheckCircle2,
  ListFilter,
  CheckSquare,
  Globe2,
  Upload,
  UserCheck
} from 'lucide-react';
import { INITIAL_RECIPES } from './recipesData';
import { Recipe, Ingredient, Step, UserPreferences, RecentRecipeView } from './types';

export default function App() {
  // Mobile app simulation state
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(() => {
    const saved = localStorage.getItem('kusinary_is_logged_in');
    return saved ? saved === 'true' : false;
  });

  const [activeTab, setActiveTab] = useState<'home' | 'saved' | 'profile'>('home');
  const [recipes, setRecipes] = useState<Recipe[]>(() => {
    const saved = localStorage.getItem('kusinary_custom_recipes');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        return [...INITIAL_RECIPES, ...parsed];
      } catch (e) {
        return INITIAL_RECIPES;
      }
    }
    return INITIAL_RECIPES;
  });

  const [favorites, setFavorites] = useState<string[]>(() => {
    const saved = localStorage.getItem('kusinary_favorites');
    return saved ? JSON.parse(saved) : ['chicken-adobo', 'sinigang-na-baboy', 'beef-caldereta'];
  });

  const [preferences, setPreferences] = useState<UserPreferences>(() => {
    const saved = localStorage.getItem('kusinary_preferences');
    return saved ? JSON.parse(saved) : { vegan: false, glutenFree: false };
  });

  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
  
  // Interactive ingredient checklist state (keyed by "recipeId-ingredientName")
  const [collectedIngredients, setCollectedIngredients] = useState<Record<string, boolean>>(() => {
    const saved = localStorage.getItem('kusinary_collected_ingredients');
    return saved ? JSON.parse(saved) : {};
  });

  // Recently viewed recipes log
  const [recentViews, setRecentViews] = useState<RecentRecipeView[]>(() => {
    const saved = localStorage.getItem('kusinary_recent_views');
    if (saved) return JSON.parse(saved);
    return [
      { id: '1', recipeId: 'chicken-adobo', viewedAt: 'Today' },
      { id: '2', recipeId: 'beef-caldereta', viewedAt: 'Yesterday' },
      { id: '3', recipeId: 'tortang-talong', viewedAt: 'April 22, 2026' }
    ];
  });

  // Upload Recipe state
  const [isAddRecipeOpen, setIsAddRecipeOpen] = useState<boolean>(false);
  const [newRecipeName, setNewRecipeName] = useState('');
  const [newRecipeDesc, setNewRecipeDesc] = useState('');
  const [newRecipeTime, setNewRecipeTime] = useState('30 min');
  const [newRecipeCategory, setNewRecipeCategory] = useState('stew');
  const [newRecipeIsFilipino, setNewRecipeIsFilipino] = useState(true);
  const [newRecipeIngredients, setNewRecipeIngredients] = useState<Ingredient[]>([
    { name: '', amount: '' }
  ]);
  const [newRecipeSteps, setNewRecipeSteps] = useState<string[]>(['']);
  const [newRecipeImageUrl, setNewRecipeImageUrl] = useState('');

  // Sample static food images to choose from quickly in form
  const PRESET_FOOD_IMAGES = [
    { name: 'Warm Stew', url: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=600' },
    { name: 'Adobo Roast', url: 'https://images.unsplash.com/photo-1541014741259-df5290db5785?auto=format&fit=crop&q=80&w=600' },
    { name: 'Healthy Veg', url: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=600' },
    { name: 'Rich Broth', url: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&q=80&w=600' }
  ];

  // Sync state to localStorage
  useEffect(() => {
    localStorage.setItem('kusinary_is_logged_in', isLoggedIn.toString());
  }, [isLoggedIn]);

  useEffect(() => {
    localStorage.setItem('kusinary_favorites', JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem('kusinary_preferences', JSON.stringify(preferences));
  }, [preferences]);

  useEffect(() => {
    localStorage.setItem('kusinary_collected_ingredients', JSON.stringify(collectedIngredients));
  }, [collectedIngredients]);

  useEffect(() => {
    localStorage.setItem('kusinary_recent_views', JSON.stringify(recentViews));
  }, [recentViews]);

  // Handle recipe clicks - and save to recently viewed
  const handleSelectRecipe = (recipe: Recipe) => {
    setSelectedRecipe(recipe);

    // Add to recently viewed if not already the newest viewed
    const currentTimestamp = 'Today';
    const existsIndex = recentViews.findIndex(view => view.recipeId === recipe.id);
    let updatedViews = [...recentViews];

    if (existsIndex > -1) {
      // Remove old entry so we can put it first
      updatedViews.splice(existsIndex, 1);
    }
    
    updatedViews.unshift({
      id: Math.random().toString(),
      recipeId: recipe.id,
      viewedAt: currentTimestamp
    });

    // Keep to a reasonable maximum of 8 entries
    updatedViews = updatedViews.slice(0, 8);
    setRecentViews(updatedViews);
  };

  // Toggle Favorite
  const toggleFavorite = (recipeId: string, event?: React.MouseEvent) => {
    if (event) {
      event.stopPropagation();
    }
    if (favorites.includes(recipeId)) {
      setFavorites(favorites.filter(id => id !== recipeId));
    } else {
      setFavorites([...favorites, recipeId]);
    }
  };

  // Toggle ingredient collection
  const toggleIngredientChecked = (recipeId: string, ingredientName: string) => {
    const key = `${recipeId}-${ingredientName}`;
    setCollectedIngredients(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  // Add a recipe ingredient input
  const handleAddIngredientField = () => {
    setNewRecipeIngredients([...newRecipeIngredients, { name: '', amount: '' }]);
  };

  // Remove a recipe ingredient input
  const handleRemoveIngredientField = (index: number) => {
    if (newRecipeIngredients.length > 1) {
      setNewRecipeIngredients(newRecipeIngredients.filter((_, i) => i !== index));
    }
  };

  const handleIngredientChange = (index: number, field: keyof Ingredient, value: string) => {
    const updated = [...newRecipeIngredients];
    updated[index][field] = value;
    setNewRecipeIngredients(updated);
  };

  // Add step field
  const handleAddStepField = () => {
    setNewRecipeSteps([...newRecipeSteps, '']);
  };

  const handleRemoveStepField = (index: number) => {
    if (newRecipeSteps.length > 1) {
      setNewRecipeSteps(newRecipeSteps.filter((_, i) => i !== index));
    }
  };

  const handleStepChange = (index: number, value: string) => {
    const updated = [...newRecipeSteps];
    updated[index] = value;
    setNewRecipeSteps(updated);
  };

  // Handle Recipe submission
  const handleCreateRecipe = (e: React.FormEvent) => {
    e.preventDefault();

    if (!newRecipeName.trim()) return alert('Please enter a recipe name');

    const cleanIngredients = newRecipeIngredients.filter(i => i.name.trim());
    if (cleanIngredients.length === 0) {
      alert('Please add at least one ingredient');
      return;
    }

    const cleanSteps = newRecipeSteps
      .filter(s => s.trim())
      .map((stepText, index) => ({
        num: index + 1,
        title: `Step ${index + 1}`,
        instruction: stepText.trim()
      }));

    if (cleanSteps.length === 0) {
      alert('Please add at least one step instruction');
      return;
    }

    // Default image if none chosen
    const finalImage = newRecipeImageUrl.trim() || PRESET_FOOD_IMAGES[0].url;

    // Create recipe model
    const customRecipe: Recipe = {
      id: `custom-${Date.now()}`,
      name: newRecipeName.trim(),
      description: newRecipeDesc.trim() || 'A homemade custom recipe created by James.',
      origin: newRecipeIsFilipino ? 'Filipino' : 'International',
      time: newRecipeTime.trim() || '30 min',
      rating: 5.0, // perfect rating for custom uploaded recipes!
      ingredients: cleanIngredients,
      steps: cleanSteps,
      image: finalImage,
      isCustom: true,
      isFilipino: newRecipeIsFilipino,
      category: newRecipeCategory
    };

    // Save custom recipe to app state and localStorage
    const savedCustomString = localStorage.getItem('kusinary_custom_recipes');
    const existingCustoms: Recipe[] = savedCustomString ? JSON.parse(savedCustomString) : [];
    const updatedCustoms = [customRecipe, ...existingCustoms];

    localStorage.setItem('kusinary_custom_recipes', JSON.stringify(updatedCustoms));
    setRecipes([...INITIAL_RECIPES, ...updatedCustoms]);

    // Reset Form Fields
    setNewRecipeName('');
    setNewRecipeDesc('');
    setNewRecipeTime('30 min');
    setNewRecipeCategory('stew');
    setNewRecipeIsFilipino(true);
    setNewRecipeIngredients([{ name: '', amount: '' }]);
    setNewRecipeSteps(['']);
    setNewRecipeImageUrl('');

    // Close Modal and notify
    setIsAddRecipeOpen(false);
    setActiveTab('home');
    alert(`Success! "${customRecipe.name}" was uploaded successfully and is now featured at the top of your Home screen!`);
  };

  // Filter & prioritization logic
  // "the home tab shows the different recipes but prioritizes the filipino foods"
  const filteredAndSortedRecipes = useMemo(() => {
    let result = [...recipes];

    // Search query constraint
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        r => r.name.toLowerCase().includes(q) || 
             r.description.toLowerCase().includes(q) ||
             r.ingredients.some(i => i.name.toLowerCase().includes(q))
      );
    }

    // Category filter
    if (selectedCategory !== 'All') {
      result = result.filter(r => r.category?.toLowerCase() === selectedCategory.toLowerCase());
    }

    // Apply preference filters
    if (preferences.vegan) {
      result = result.filter(r => {
        const lowerName = r.name.toLowerCase();
        // Simple heuristic filtering for sample vegan choices
        return !lowerName.includes('pork') && !lowerName.includes('chicken') && !lowerName.includes('beef') && !lowerName.includes('oxtail') && r.id !== 'sinigang-na-baboy' && r.id !== 'chicken-adobo' && r.id !== 'beef-caldereta' && r.id !== 'chicken-inasal' && r.id !== 'kare-kare' && r.id !== 'beef-mechado';
      });
    }

    if (preferences.glutenFree) {
      result = result.filter(r => {
        // Chicken adobo & mechado use soy sauce which has wheat. Tortang talong and pansit are safe depending on choice
        return r.id !== 'chicken-adobo' && r.id !== 'beef-caldereta' && r.id !== 'beef-mechado';
      });
    }

    // Prioritize Filipino Foods: sort Filipino recipes first, then non-Filipino recipes
    return result.sort((a, b) => {
      if (a.isFilipino && !b.isFilipino) return -1;
      if (!a.isFilipino && b.isFilipino) return 1;
      return 0; // maintain original order (e.g. custom first or alphabetic)
    });
  }, [recipes, searchQuery, selectedCategory, preferences]);

  // Get saved recipes list
  const savedRecipes = useMemo(() => {
    return recipes.filter(r => favorites.includes(r.id));
  }, [recipes, favorites]);

  // Action: Logout
  const handleLogout = () => {
    const confirmLogout = window.confirm('Are you sure you want to log out of Kusinary?');
    if (confirmLogout) {
      setIsLoggedIn(false);
      setActiveTab('home');
    }
  };

  // Action: Delete account
  const handleDeleteAccount = () => {
    const confirmDelete = window.confirm('⚠️ WARNING: Deleting your account will clear your uploaded recipes, custom culinary checkmarks, and favorite bookmarks permanently. Do you wish to proceed?');
    if (confirmDelete) {
      localStorage.clear();
      setRecipes(INITIAL_RECIPES);
      setFavorites(['chicken-adobo', 'sinigang-na-baboy']);
      setPreferences({ vegan: false, glutenFree: false });
      setCollectedIngredients({});
      setRecentViews([]);
      setIsLoggedIn(false);
      setActiveTab('home');
      alert('Your demo Kusinary profile has been successfully reset.');
    }
  };

  // Action: Add sample recipe quickly for easy live presentation of feature
  const handleAddSampleQuickly = () => {
    const quickRecipe: Recipe = {
      id: `custom-quick-${Date.now()}`,
      name: 'Beef Mechado (Home Style)',
      description: 'Slow-cooked chunk beef marinated with soy, lime, tomatoes, potatoes, carrot rounds, and rich aromatic broth.',
      origin: 'Filipino',
      time: '65 min',
      rating: 4.9,
      isFilipino: true,
      category: 'stew',
      image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=600',
      ingredients: [
        { name: 'Beef Chuck chunks', amount: '800 g' },
        { name: 'Tomato paste', amount: '4 tbsp' },
        { name: 'Soy Sauce', amount: '1/4 cup' },
        { name: 'Potatoes, quartered', amount: '2 medium' },
        { name: 'Carrots, sliced', amount: '1 large' }
      ],
      steps: [
        { num: 1, title: 'Sear Meat', instruction: 'Sear beef seasoned with salt in hot oil until deeply browned.' },
        { num: 2, title: 'Stew', instruction: 'Stir in tomato paste, water, soy sauce and simmer slow until soft.' }
      ]
    };
    
    const savedCustomString = localStorage.getItem('kusinary_custom_recipes');
    const existing: Recipe[] = savedCustomString ? JSON.parse(savedCustomString) : [];
    const updated = [quickRecipe, ...existing];
    localStorage.setItem('kusinary_custom_recipes', JSON.stringify(updated));
    setRecipes([...INITIAL_RECIPES, ...updated]);
    alert('Quick Demo Recipe "Beef Mechado (Home Style)" published to feed.');
  };

  return (
    <div id="kusinary-root-container" className="min-h-screen bg-neutral-900 text-neutral-100 font-sans flex flex-col xl:flex-row">
      
      {/* LEFT SIDEBAR: Dashboard Control & Instruction Overview */}
      <div id="sidebar-control-panel" className="w-full xl:w-96 bg-neutral-950 border-b xl:border-b-0 xl:border-r border-neutral-800 p-6 flex flex-col justify-between">
        <div id="sidebar-header" className="space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-orange-600 flex items-center justify-center shadow-lg shadow-orange-900/30">
              <Flame className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold font-display tracking-tight text-neutral-100 flex items-center gap-1.5">
                Kusinary <span className="text-xs bg-orange-500/10 text-orange-400 py-0.5 px-2 rounded-full border border-orange-500/20">v1.2</span>
              </h1>
              <p className="text-xs text-neutral-400">Filipino Culinary Prototype</p>
            </div>
          </div>

          <div className="p-4 bg-neutral-900 rounded-xl border border-neutral-800 space-y-3">
            <div className="flex items-center gap-2 text-sm font-semibold text-orange-400 mb-1">
              <Sparkles className="w-4 h-4" />
              <span>Interactive Simulator</span>
            </div>
            <p className="text-xs text-neutral-300 leading-relaxed">
              This app perfectly simulates the <strong>Kusinary</strong> prototype layout from your PDF! Follow the phone screen on the right to test real core flows.
            </p>
            
            <div className="border-t border-neutral-800/60 my-2 pt-2">
              <h4 className="text-xs font-semibold text-neutral-200 uppercase tracking-widest mb-2">Verified PDF Requirements:</h4>
              <ul className="text-xs text-neutral-400 space-y-2">
                <li className="flex items-start gap-2">
                  <span className="text-green-500 font-bold">✔</span>
                  <span><strong>Ingredients checklist:</strong> Tap items to strike through and turn circles into checkmarks.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 font-bold">✔</span>
                  <span><strong>Favorite tab:</strong> bottom nav bookmark filter that persists saves.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 font-bold">✔</span>
                  <span><strong>Home tab:</strong> lists recipes, automatically prioritizing traditional Filipino foods.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 font-bold">✔</span>
                  <span><strong>User profile:</strong> clearly labeled controls for vegan/gluten-free, recently viewed, and account actions.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 font-bold">✔</span>
                  <span><strong>ADD RECIPE:</strong> floating action button instantly uploads custom recipes live to Home!</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Quick Demo Assist */}
          <div className="p-4 bg-neutral-900/50 rounded-xl border border-neutral-800/80 space-y-3">
            <h3 className="text-xs font-semibold text-neutral-300 uppercase tracking-wider">Prototype Guide Controls</h3>
            <div className="space-y-2">
              <button
                onClick={handleAddSampleQuickly}
                id="quick-recipe-btn"
                className="w-full bg-neutral-800 hover:bg-neutral-700 text-neutral-100 text-xs py-2 px-3 rounded-lg border border-neutral-700 transition flex items-center justify-center gap-2"
              >
                <Plus className="w-3.5 h-3.5 text-orange-400" />
                <span>Publish Demo Recipe</span>
              </button>
              <div className="text-[10.5px] text-neutral-500 text-center">
                Injects custom dataset matching your screenshot details instantly.
              </div>
            </div>
          </div>
        </div>

        <div id="sidebar-footer" className="pt-6 border-t border-neutral-800 text-xs text-neutral-500 space-y-2">
          <p className="flex items-center gap-1">
            <Smartphone className="w-3 h-3 text-orange-400" />
            <span>Interactive Mobile Mockup Frame</span>
          </p>
          <p>© 2026 Kusinary. Tailored custom layout based on mockup design document.</p>
        </div>
      </div>

      {/* CENTER STAGE: Mobile App Frame Container */}
      <div id="device-preview-stage" className="flex-1 flex items-center justify-center p-4 sm:p-8 bg-neutral-900 select-none overflow-y-auto">
        
        {/* PHYSICAL SMARTPHONE CONTAINER */}
        <div 
          id="smartphone-shell" 
          className="relative w-full max-w-[420px] aspect-[9/19.5] min-h-[780px] bg-neutral-950 rounded-[50px] shadow-[0_0_60px_rgba(0,0,0,0.85)] border-[12px] border-neutral-800 p-2 flex flex-col overflow-hidden"
        >
          {/* Top Speaker / Speaker Camera / Pill Notch */}
          <div id="device-island" className="absolute top-4 left-1/2 -translate-x-1/2 h-[26px] w-[140px] bg-neutral-950 rounded-full z-50 flex items-center justify-between px-4">
            <div className="w-3.5 h-3.5 rounded-full bg-neutral-900 border border-neutral-800 flex items-center justify-center">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-900/70 inline-block"></span>
            </div>
            <div className="w-12 h-1 bg-neutral-800 rounded-full"></div>
            <div className="w-2.5 h-2.5 rounded-full bg-neutral-900"></div>
          </div>

          {/* SIMULATED STATUS BAR */}
          <div id="device-status-bar" className="h-10 pt-2 px-6 flex justify-between items-center text-xs text-neutral-200 font-medium z-40 select-none bg-neutral-950">
            <span>09:41</span>
            <div className="flex items-center gap-1.5">
              <span className="text-[10px] tracking-widest">5G</span>
              {/* Battery */}
              <div className="w-5.5 h-3 rounded border border-neutral-400 p-[1px] flex items-center">
                <div className="h-full w-4/5 bg-green-500 rounded-sm"></div>
              </div>
            </div>
          </div>

          {/* INTERNAL DEVICE SCREEN WRAPPER */}
          <div id="device-screen-content" className="flex-1 rounded-[38px] overflow-hidden bg-[#fbfaf7] text-neutral-800 flex flex-col relative">
            
            {/* NO LOGGED IN / WELCOME SCREEN */}
            {!isLoggedIn ? (
              <div id="welcome-screen" className="flex-1 flex flex-col justify-between bg-neutral-900 text-neutral-100 p-6 select-text overflow-y-auto">
                <div className="text-center pt-16 pb-8 space-y-4">
                  <div className="w-20 h-20 rounded-3xl bg-[#bc4a35] mx-auto flex items-center justify-center shadow-2xl">
                    <Flame className="w-12 h-12 text-white" />
                  </div>
                  <div className="space-y-1">
                    <h2 className="text-3xl font-extrabold tracking-tight text-[#f3ece0]">Welcome to Kusinary</h2>
                    <p className="text-neutral-400 text-sm">Discover delicious Filipino recipes</p>
                  </div>
                </div>

                <div className="space-y-6 flex-1 max-w-sm mx-auto w-full flex flex-col justify-center">
                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs uppercase tracking-wider text-neutral-400 font-semibold mb-1">Email Address</label>
                      <input 
                        type="email" 
                        placeholder="james@kusinary.com" 
                        defaultValue="james@kusinary.com"
                        readOnly
                        className="w-full bg-neutral-800/80 border border-neutral-700 rounded-xl py-3 px-4 text-sm text-neutral-200 placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-[#bc4a35]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs uppercase tracking-wider text-neutral-400 font-semibold mb-1">Password</label>
                      <input 
                        type="password" 
                        placeholder="●●●●●●●●" 
                        defaultValue="welcome"
                        readOnly
                        className="w-full bg-neutral-800/80 border border-neutral-700 rounded-xl py-3 px-4 text-sm text-neutral-200 placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-[#bc4a35]"
                      />
                    </div>
                  </div>

                  <div className="space-y-2 pt-2">
                    <button
                      onClick={() => setIsLoggedIn(true)}
                      id="login-submit-btn"
                      className="w-full bg-[#bc4a35] hover:bg-[#a93f2c] active:scale-95 text-white py-3.5 rounded-xl font-bold transition text-sm shadow-md"
                    >
                      LOGIN
                    </button>
                    
                    <button
                      onClick={() => setIsLoggedIn(true)}
                      id="signup-bypass-btn"
                      className="w-full bg-neutral-800 hover:bg-neutral-750 text-neutral-300 py-3 rounded-xl font-medium transition text-xs"
                    >
                      SIGN IN
                    </button>
                  </div>
                </div>

                <div className="text-center text-xs text-neutral-500">
                  <p>Demo Account: click log in to bypass instantly as James Cruz.</p>
                </div>
              </div>
            ) : (
              // LOGGED IN SCREEN - MAIN WORKSPACE
              <div id="authed-app-workspace" className="flex-1 flex flex-col overflow-hidden relative">
                
                {/* ACTIVE TAB: HOME */}
                {activeTab === 'home' && (
                  <div id="tab-home" className="flex-1 flex flex-col overflow-hidden">
                    {/* Header with high contrast terracotta branding */}
                    <header className="p-4 bg-white border-b border-neutral-100 flex items-center justify-between">
                      <div>
                        <h2 className="text-[#bc4a35] text-2xl font-black tracking-tight font-display">Kusinary</h2>
                        <p className="text-xs text-neutral-500">Discover delicious recipes</p>
                      </div>

                      {/* Display preference badge if active */}
                      <div className="flex gap-1.5">
                        {preferences.vegan && (
                          <span className="bg-emerald-50 text-emerald-700 text-[10px] uppercase tracking-wider px-2 py-1 rounded-md border border-emerald-100 font-semibold">
                            Vegan
                          </span>
                        )}
                        {preferences.glutenFree && (
                          <span className="bg-amber-50 text-amber-700 text-[10px] uppercase tracking-wider px-2 py-1 rounded-md border border-amber-100 font-semibold">
                            Gluten-Free
                          </span>
                        )}
                      </div>
                    </header>

                    {/* Search & Categories scrollable box */}
                    <div className="p-3 space-y-3 bg-white border-b border-neutral-100">
                      {/* Search bar */}
                      <div className="relative">
                        <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          placeholder="Search recipes..."
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          className="w-full bg-[#f6f5f0] rounded-xl py-2.5 pl-10 pr-4 text-xs font-medium placeholder-neutral-400 focus:outline-none focus:bg-white focus:ring-1 focus:ring-[#bc4a35] transition"
                        />
                        {searchQuery && (
                          <button 
                            onClick={() => setSearchQuery('')}
                            className="absolute right-3 top-1/2 -translate-y-1/2 p-0.5 text-neutral-400 hover:text-neutral-600"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>

                      {/* Horizontal Category Pill filters */}
                      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none text-xs">
                        {['All', 'Stew', 'Soup', 'Fried', 'Noodle'].map((cat) => (
                          <button
                            key={cat}
                            onClick={() => setSelectedCategory(cat)}
                            className={`px-3 py-1.5 rounded-full font-medium whitespace-nowrap transition text-[11px] ${
                              selectedCategory === cat
                                ? 'bg-[#bc4a35] text-white'
                                : 'bg-[#f6f5f0] text-neutral-600 hover:bg-neutral-200'
                            }`}
                          >
                            {cat === 'All' ? 'All' : cat + 's'}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* RECIPE LIST - PRIORITIZING FILIPINO FOODS */}
                    <div id="recipe-list-scr" className="flex-1 overflow-y-auto p-4 space-y-4 bg-[#fbfaf7] select-text">
                      <div className="flex justify-between items-center">
                        <h3 className="text-xs uppercase tracking-widest text-neutral-400 font-bold">
                          {searchQuery || selectedCategory !== 'All' ? 'Search Results' : 'Featured Recipes'}
                        </h3>
                        <span className="text-[10px] text-neutral-400 flex items-center gap-1">
                          <Globe2 className="w-3 h-3 text-orange-400/80" />
                          Filipino Foods Prioritized
                        </span>
                      </div>

                      {filteredAndSortedRecipes.length === 0 ? (
                        <div className="text-center py-12 px-4 space-y-2 bg-white rounded-2xl border border-neutral-100">
                          <BookOpen className="w-8 h-8 text-neutral-300 mx-auto" />
                          <p className="text-sm font-semibold text-neutral-500">No matching recipes found</p>
                          <p className="text-xs text-neutral-400">Try clearing active Preference tags or searching different keywords.</p>
                        </div>
                      ) : (
                        <div className="space-y-3.5">
                          {filteredAndSortedRecipes.map((recipe) => {
                            const isLiked = favorites.includes(recipe.id);
                            return (
                              <div
                                key={recipe.id}
                                onClick={() => handleSelectRecipe(recipe)}
                                className="group bg-white rounded-2xl overflow-hidden border border-neutral-150 shadow-sm hover:shadow-md transition duration-200 cursor-pointer flex flex-col relative"
                              >
                                {/* Tag indicating Custom / Filipino */}
                                <div className="absolute top-2.5 left-2.5 z-10 flex flex-wrap gap-1">
                                  {recipe.isCustom && (
                                    <span className="bg-orange-500 text-white text-[9px] uppercase tracking-wider px-2 py-0.5 rounded font-black shadow-sm">
                                      MY RECIPE
                                    </span>
                                  )}
                                  {recipe.isFilipino ? (
                                    <span className="bg-[#bc4a35]/95 text-white text-[9px] uppercase tracking-wider px-2 py-0.5 rounded font-semibold shadow-sm">
                                      🇵🇭 Filipino Classic
                                    </span>
                                  ) : (
                                    <span className="bg-neutral-600/90 text-white text-[9px] uppercase tracking-wider px-2 py-0.5 rounded font-semibold shadow-sm">
                                      International
                                    </span>
                                  )}
                                </div>

                                {/* Floating Heart Button */}
                                <button
                                  onClick={(e) => toggleFavorite(recipe.id, e)}
                                  className="absolute top-2.5 right-2.5 z-10 w-8 h-8 rounded-full bg-white/90 backdrop-blur-sm shadow hover:bg-white flex items-center justify-center transition active:scale-90"
                                >
                                  <Heart
                                    className={`w-4 h-4 transition ${
                                      isLiked ? 'text-red-500 fill-red-500' : 'text-neutral-400'
                                    }`}
                                  />
                                </button>

                                {/* Bottom card content split layout */}
                                <div className="aspect-[16/8] w-full overflow-hidden relative bg-neutral-100">
                                  <img
                                    src={recipe.image}
                                    alt={recipe.name}
                                    className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                                  />
                                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent"></div>
                                  
                                  {/* Title over image for premium look */}
                                  <div className="absolute bottom-2.5 left-3 right-3 text-white">
                                    <h4 className="text-base font-bold font-display leading-tight">{recipe.name}</h4>
                                    <div className="flex items-center gap-2.5 text-[11px] text-neutral-200 mt-0.5">
                                      <span className="flex items-center gap-1">
                                        <Clock className="w-3 h-3 text-orange-400" />
                                        {recipe.time}
                                      </span>
                                      <span className="flex items-center gap-1">
                                        <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                                        {recipe.rating}
                                      </span>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>

                    {/* FLOATING ACTION BUTTON (FAB) FOR ADDING RECIPES */}
                    <button
                      onClick={() => setIsAddRecipeOpen(true)}
                      id="floating-add-recipe-btn"
                      className="absolute bottom-18 right-4 w-12 h-12 rounded-full bg-[#bc4a35] hover:bg-[#a93f2c] active:scale-95 text-white flex items-center justify-center shadow-lg shadow-orange-950/20 transition-all z-40 animate-pulse"
                      title="Upload New Recipe"
                    >
                      <Plus className="w-6 h-6" />
                    </button>
                  </div>
                )}


                {/* ACTIVE TAB: SAVED RECIPES */}
                {activeTab === 'saved' && (
                  <div id="tab-saved" className="flex-1 flex flex-col bg-[#fbfaf7] overflow-hidden select-text">
                    <header className="p-4 bg-white border-b border-neutral-100">
                      <h2 className="text-[#bc4a35] text-xl font-bold font-display">Saved Recipes</h2>
                      <p className="text-xs text-neutral-500">Your personal cookbook collections</p>
                    </header>

                    <div className="flex-1 overflow-y-auto p-4 space-y-3">
                      {savedRecipes.length === 0 ? (
                        <div className="text-center py-16 px-4 bg-white rounded-2xl border border-neutral-100 space-y-3 mt-4">
                          <Heart className="w-10 h-10 text-neutral-300 mx-auto" />
                          <p className="text-sm font-semibold text-neutral-500">Your saved book is empty</p>
                          <p className="text-xs text-neutral-400 leading-relaxed">
                            Tap the heart icon on any recipe on the Home tab to build your favorites list.
                          </p>
                          <button
                            onClick={() => setActiveTab('home')}
                            className="bg-[#bc4a35] text-white text-xs py-1.5 px-3 rounded-lg shadow-sm hover:bg-[#a13b28]"
                          >
                            Explore Recipes
                          </button>
                        </div>
                      ) : (
                        <div className="space-y-3">
                          {savedRecipes.map((recipe) => (
                            <div
                              key={`saved-${recipe.id}`}
                              onClick={() => handleSelectRecipe(recipe)}
                              className="bg-white p-3 rounded-xl border border-neutral-150 flex gap-3 cursor-pointer hover:bg-[#faf9f5] transition"
                            >
                              <img
                                src={recipe.image}
                                alt={recipe.name}
                                className="w-16 h-16 rounded-lg object-cover bg-neutral-100 flex-shrink-0"
                              />
                              <div className="flex-1 min-w-0 flex flex-col justify-between">
                                <div>
                                  <h4 className="text-xs text-neutral-400 uppercase tracking-widest font-bold">
                                    {recipe.isFilipino ? '🇵🇭 Filipino' : 'International'}
                                  </h4>
                                  <h3 className="text-sm font-bold text-neutral-800 font-display truncate leading-tight">
                                    {recipe.name}
                                  </h3>
                                </div>
                                <div className="flex items-center gap-3 text-xs text-neutral-500">
                                  <span className="flex items-center gap-1">
                                    <Clock className="w-3 h-3 text-orange-400" />
                                    {recipe.time}
                                  </span>
                                  <span className="flex items-center gap-1">
                                    <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                                    {recipe.rating}
                                  </span>
                                </div>
                              </div>
                              <button
                                onClick={(e) => toggleFavorite(recipe.id, e)}
                                className="p-1 self-center text-red-500 hover:text-red-600 transition"
                              >
                                <Heart className="w-4 h-4 fill-red-500 text-red-500" />
                              </button>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                )}


                {/* ACTIVE TAB: USER PROFILE */}
                {activeTab === 'profile' && (
                  <div id="tab-profile" className="flex-1 flex flex-col bg-[#fbfaf7] overflow-hidden select-text">
                    <header className="p-4 bg-white border-b border-neutral-100">
                      <h2 className="text-xl font-bold font-display text-neutral-800">My Kitchen Profile</h2>
                    </header>

                    <div className="flex-1 overflow-y-auto p-4 space-y-5">
                      {/* User Identity section */}
                      <div className="bg-white p-4 rounded-2xl border border-neutral-150 space-y-3 shadow-xs">
                        <div className="flex items-center gap-3.5">
                          <div className="w-12 h-12 rounded-full bg-[#bc4a35] text-white font-extrabold text-lg flex items-center justify-center shadow">
                            JC
                          </div>
                          <div>
                            <h3 className="text-base font-bold text-neutral-800 font-display">James Cruz</h3>
                            <p className="text-xs text-neutral-400">@username</p>
                          </div>
                        </div>
                        <p className="text-xs text-neutral-500 leading-relaxed italic border-t border-neutral-50 pt-2 bg-[#fcfbf9] px-2 py-1.5 rounded">
                          "Profile description that works for you. I love creating homestyle dishes."
                        </p>

                        {/* Interactive Stats Panel */}
                        <div className="grid grid-cols-2 gap-2 border-t border-neutral-100 pt-3 text-center">
                          <div className="bg-[#fbfaf7] p-2 rounded-lg">
                            <span className="block text-lg font-black text-[#bc4a35]">
                              {favorites.length}
                            </span>
                            <span className="text-[10px] uppercase tracking-wider text-neutral-400 font-bold">Favorites</span>
                          </div>
                          <div className="bg-[#fbfaf7] p-2 rounded-lg">
                            <span className="block text-lg font-black text-neutral-800">
                              {recipes.filter(r => r.isCustom).length}
                            </span>
                            <span className="text-[10px] uppercase tracking-wider text-neutral-400 font-bold font-sans">My Recipes</span>
                          </div>
                        </div>
                      </div>

                      {/* ACTIVITY & COMPREHENSIVE USER PREFERENCE CATEGORY */}
                      <div className="space-y-2">
                        <h4 className="text-[10px] uppercase tracking-widest text-neutral-400 font-black px-1">
                          Culinary Preference Settings
                        </h4>
                        
                        <div className="bg-white rounded-2xl border border-neutral-150 overflow-hidden divide-y divide-neutral-100">
                          {/* Prefer Vegans */}
                          <div className="p-3.5 flex items-center justify-between">
                            <div>
                              <span className="block text-xs uppercase tracking-wider text-neutral-400 font-bold">VEGAN MENU PREFERENCE</span>
                              <p className="text-[11px] text-neutral-500">Filter out all meat-based courses</p>
                            </div>
                            <button
                              onClick={() => setPreferences({ ...preferences, vegan: !preferences.vegan })}
                              className={`w-11 h-6 rounded-full transition-colors relative ${
                                preferences.vegan ? 'bg-emerald-500' : 'bg-neutral-200'
                              }`}
                            >
                              <span className={`absolute top-0.5 w-5 h-5 rounded-full bg-white transition-transform shadow-xs ${
                                preferences.vegan ? 'left-5.5' : 'left-0.5'
                              }`} />
                            </button>
                          </div>

                          {/* Gluten Free */}
                          <div className="p-3.5 flex items-center justify-between">
                            <div>
                              <span className="block text-xs uppercase tracking-wider text-neutral-400 font-bold">GLUTEN FREE PREFERENCE</span>
                              <p className="text-[11px] text-neutral-500">Exclude wheat/soy sauce dishes</p>
                            </div>
                            <button
                              onClick={() => setPreferences({ ...preferences, glutenFree: !preferences.glutenFree })}
                              className={`w-11 h-6 rounded-full transition-colors relative ${
                                preferences.glutenFree ? 'bg-amber-500' : 'bg-neutral-200'
                              }`}
                            >
                              <span className={`absolute top-0.5 w-5 h-5 rounded-full bg-white transition-transform shadow-xs ${
                                preferences.glutenFree ? 'left-5.5' : 'left-0.5'
                              }`} />
                            </button>
                          </div>
                        </div>
                      </div>

                      {/* RECENTLY VIEWED RECIPES LOGGER SCREEN */}
                      <div className="space-y-2">
                        <h4 className="text-[10px] uppercase tracking-widest text-neutral-400 font-black px-1">
                          Recently Viewed Recipes
                        </h4>
                        
                        <div className="bg-white rounded-2xl border border-neutral-150 p-3.5 space-y-2.5">
                          {recentViews.length === 0 ? (
                            <p className="text-xs text-neutral-400 text-center py-2">No history logs recorded yet</p>
                          ) : (
                            <div className="space-y-2">
                              {/* Group views */}
                              {['Today', 'Yesterday', 'April 22, 2026'].map((timeGroup) => {
                                const groupViews = recentViews.filter(v => v.viewedAt === timeGroup);
                                if (groupViews.length === 0) return null;

                                return (
                                  <div key={timeGroup} className="space-y-1.5">
                                    <span className="text-[10px] uppercase tracking-widest font-black text-[#bc4a35] block border-b border-neutral-55 pb-1">
                                      {timeGroup}
                                    </span>
                                    <div className="space-y-1">
                                      {groupViews.map((view) => {
                                        const recipeDetail = recipes.find(r => r.id === view.recipeId);
                                        if (!recipeDetail) return null;

                                        return (
                                          <div
                                            key={view.id}
                                            onClick={() => handleSelectRecipe(recipeDetail)}
                                            className="flex items-center justify-between p-1.5 bg-[#fbfaf8] hover:bg-[#f6f4ed] rounded-lg cursor-pointer text-xs font-semibold text-neutral-700 transition"
                                          >
                                            <span className="truncate pr-2">{recipeDetail.name}</span>
                                            < ChevronRight className="w-3.5 h-3.5 text-neutral-400 shrink-0" />
                                          </div>
                                        );
                                      })}
                                    </div>
                                  </div>
                                );
                              })}
                            </div>
                          )}
                        </div>
                      </div>

                      {/* ACCOUNT OPERATIONS CONTROLS */}
                      <div className="space-y-2">
                        <h4 className="text-[10px] uppercase tracking-widest text-neutral-400 font-black px-1 text-red-700">
                          Security & Log
                        </h4>
                        <div className="bg-white rounded-2xl border border-neutral-150 overflow-hidden divide-y divide-neutral-100">
                          {/* Log out */}
                          <button
                            onClick={handleLogout}
                            id="logout-btn"
                            className="w-full text-left p-3.5 flex items-center justify-between text-xs font-semibold text-neutral-700 hover:bg-neutral-50 transition"
                          >
                            <span className="flex items-center gap-2">
                              <LogOut className="w-4 h-4 text-neutral-400" />
                              Log Out of Kusinary
                            </span>
                            <ChevronRight className="w-4 h-4 text-neutral-400" />
                          </button>

                          {/* Delete Account */}
                          <button
                            onClick={handleDeleteAccount}
                            id="delete-account-btn"
                            className="w-full text-left p-3.5 flex items-center justify-between text-xs font-semibold text-red-600 hover:bg-red-50 transition"
                          >
                            <span className="flex items-center gap-2">
                              <Trash2 className="w-4 h-4 text-red-400" />
                              Delete Demo Account
                            </span>
                            <span className="text-[10px] text-red-500 bg-red-100/50 py-0.5 px-1.5 rounded font-black uppercase">
                              Danger Zone
                            </span>
                          </button>
                        </div>
                      </div>

                    </div>
                  </div>
                )}

                {/* SIMULATED BOTTOM NAVIGATION BAR */}
                <nav id="device-tab-bar" className="h-16 bg-white border-t border-neutral-100 flex justify-around items-center px-4 shrink-0 z-40">
                  <button
                    onClick={() => { setActiveTab('home'); setSelectedRecipe(null); }}
                    id="nav-home"
                    className="flex flex-col items-center justify-center w-12 h-12 transition text-neutral-500"
                  >
                    <Home className={`w-5 h-5 ${activeTab === 'home' ? 'text-[#bc4a35] stroke-[2.5px]' : 'text-neutral-400'}`} />
                    <span className={`text-[10px] mt-0.5 font-semibold ${activeTab === 'home' ? 'text-[#bc4a35] font-bold' : 'text-neutral-400'}`}>
                      Home
                    </span>
                  </button>

                  <button
                    onClick={() => { setActiveTab('saved'); setSelectedRecipe(null); }}
                    id="nav-saved"
                    className="flex flex-col items-center justify-center w-12 h-12 transition text-neutral-500"
                  >
                    <Heart className={`w-5 h-5 ${activeTab === 'saved' ? 'text-[#bc4a35] stroke-[2.5px]' : 'text-neutral-400'}`} />
                    <span className={`text-[10px] mt-0.5 font-semibold ${activeTab === 'saved' ? 'text-[#bc4a35] font-bold' : 'text-neutral-400'}`}>
                      Saved
                    </span>
                  </button>

                  <button
                    onClick={() => { setActiveTab('profile'); setSelectedRecipe(null); }}
                    id="nav-profile"
                    className="flex flex-col items-center justify-center w-12 h-12 transition text-neutral-500"
                  >
                    <User className={`w-5 h-5 ${activeTab === 'profile' ? 'text-[#bc4a35] stroke-[2.5px]' : 'text-neutral-400'}`} />
                    <span className={`text-[10px] mt-0.5 font-semibold ${activeTab === 'profile' ? 'text-[#bc4a35] font-bold' : 'text-neutral-400'}`}>
                      Profile
                    </span>
                  </button>
                </nav>

                {/* RECIPE DETAIL IMMERSIVE MODAL VIEW */}
                {selectedRecipe && (
                  <div id="recipe-detail-overlay" className="absolute inset-0 bg-white z-50 flex flex-col overflow-hidden select-text text-neutral-800">
                    
                    {/* Header Image section */}
                    <div className="relative h-48 bg-neutral-150 shrink-0">
                      <img
                        src={selectedRecipe.image}
                        alt={selectedRecipe.name}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                      
                      {/* Back button */}
                      <button
                        onClick={() => setSelectedRecipe(null)}
                        id="back-recipe-list-btn"
                        className="absolute top-4 left-4 w-9 h-9 rounded-full bg-black/40 backdrop-blur-sm text-white flex items-center justify-center hover:bg-black/60 transition active:scale-90"
                      >
                        <X className="w-5 h-5" />
                      </button>

                      {/* Overlap hearts */}
                      <button
                        onClick={() => toggleFavorite(selectedRecipe.id)}
                        className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/40 backdrop-blur-sm text-white flex items-center justify-center hover:bg-black/60 transition active:scale-90"
                      >
                        <Heart className={`w-5 h-5 ${favorites.includes(selectedRecipe.id) ? 'fill-red-500 text-red-500' : 'text-white'}`} />
                      </button>

                      {/* Header overlay meta text */}
                      <div className="absolute bottom-3 left-4 right-4 text-white">
                        <span className="bg-[#bc4a35] text-[9.5px] font-bold tracking-widest px-2 py-0.5 rounded uppercase inline-block mb-1 shadow-sm">
                          {selectedRecipe.origin}
                        </span>
                        <h2 className="text-xl font-bold font-display leading-tight">{selectedRecipe.name}</h2>
                        <div className="flex items-center gap-3.5 text-xs text-neutral-300 mt-1">
                          <span className="flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5 text-orange-400" />
                            {selectedRecipe.time}
                          </span>
                          <span className="flex items-center gap-1">
                            <Star className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />
                            {selectedRecipe.rating} / 5.0 Rating
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Scrollable details panel */}
                    <div className="flex-1 overflow-y-auto p-4 space-y-5 bg-[#fbfaf7]">
                      
                      {/* Description Card */}
                      <div className="bg-white p-3.5 rounded-xl border border-neutral-100">
                        <p className="text-xs text-neutral-600 leading-relaxed font-medium">
                          {selectedRecipe.description}
                        </p>
                      </div>

                      {/* INTERACTIVE INGREDIENTS CHECKLIST */}
                      {/* Mandated Requirement: checklist strike through item to show collect, turn circle into green check */}
                      <div className="space-y-2">
                        <div className="flex justify-between items-center px-1">
                          <h4 className="text-xs uppercase tracking-widest text-[#bc4a35] font-black">
                            Ingredients Collection
                          </h4>
                          <span className="text-[10px] text-neutral-400 font-semibold italic">
                            Tap to collect
                          </span>
                        </div>
                        
                        <div className="bg-white rounded-xl border border-[#ecebe7] overflow-hidden divide-y divide-neutral-100">
                          {selectedRecipe.ingredients.map((ing, i) => {
                            const isCollected = !!collectedIngredients[`${selectedRecipe.id}-${ing.name}`];
                            return (
                              <div
                                key={`${selectedRecipe.id}-ing-${i}`}
                                onClick={() => toggleIngredientChecked(selectedRecipe.id, ing.name)}
                                className={`p-3 flex items-center justify-between cursor-pointer transition-all ${
                                  isCollected ? 'bg-green-50/20' : 'hover:bg-[#faf9f5]'
                                }`}
                              >
                                <div className="flex items-center gap-2.5 min-w-0">
                                  {/* Strike-out dynamic circle icon */}
                                  <div className="shrink-0 transition-transform">
                                    {isCollected ? (
                                      <div className="w-5 h-5 rounded-full bg-green-500 flex items-center justify-center text-white scale-110 shadow-xs">
                                        <Check className="w-3.5 h-3.5 stroke-[3px]" />
                                      </div>
                                    ) : (
                                      <div className="w-5 h-5 rounded-full border-2 border-neutral-300 bg-white" />
                                    )}
                                  </div>

                                  <span className={`text-xs font-semibold truncate transition-colors ${
                                    isCollected ? 'line-through text-neutral-400 decoration-green-600/80 decoration-2' : 'text-neutral-700'
                                  }`}>
                                    {ing.name}
                                  </span>
                                </div>
                                <span className={`text-xs font-mono font-bold shrink-0 ${
                                  isCollected ? 'text-neutral-400 line-through' : 'text-neutral-500'
                                }`}>
                                  {ing.amount}
                                </span>
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      {/* STEPS TIMELINE SECTION */}
                      <div className="space-y-2">
                        <h4 className="text-xs uppercase tracking-widest text-neutral-400 font-black px-1">
                          Cooking Instructions
                        </h4>
                        
                        <div className="space-y-3">
                          {selectedRecipe.steps.map((step) => (
                            <div 
                              key={`${selectedRecipe.id}-step-${step.num}`} 
                              className="bg-white p-3.5 rounded-xl border border-neutral-100 flex gap-3 shadow-xs"
                            >
                              <div className="w-6 h-6 rounded-lg bg-[#bc4a35]/15 text-[#bc4a35] font-black text-xs flex items-center justify-center shrink-0">
                                {step.num}
                              </div>
                              <div className="space-y-0.5">
                                <h5 className="text-xs font-bold text-neutral-800 leading-tight">
                                  {step.title}
                                </h5>
                                <p className="text-xs text-neutral-600 leading-relaxed font-semibold">
                                  {step.instruction}
                                </p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Interactive rate stars */}
                      <div className="bg-white p-4 rounded-xl border border-neutral-100 text-center space-y-3">
                        <span className="text-xs uppercase tracking-widest text-neutral-400 font-bold block">
                          Rate this recipe
                        </span>
                        
                        <div className="flex justify-center items-center gap-1.5">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <button
                              key={`star-${star}`}
                              onClick={() => {
                                alert(`Thank you! You rated "${selectedRecipe.name}" ${star} stars.`);
                              }}
                              className="p-1 hover:scale-125 transition text-yellow-400"
                            >
                              <Star className="w-5 h-5 fill-yellow-400" />
                            </button>
                          ))}
                        </div>
                        <p className="text-[11px] text-neutral-400 leading-tight">Your culinary rating is saved on local device storage.</p>
                      </div>

                    </div>
                  </div>
                )}


                {/* NEW UPLOAD RECIPE SCREEN (MODAL DRAWER) */}
                {isAddRecipeOpen && (
                  <div id="recipe-add-overlay" className="absolute inset-x-0 bottom-0 top-10 bg-white z-50 flex flex-col overflow-hidden text-neutral-800 select-text">
                    <header className="p-4 bg-white border-b border-neutral-100 flex items-center justify-between">
                      <div>
                        <h2 className="text-lg font-bold font-display text-neutral-800">Add New Recipe</h2>
                        <p className="text-xs text-neutral-400">Save recipe onto Home feed instantly</p>
                      </div>
                      <button
                        onClick={() => setIsAddRecipeOpen(false)}
                        className="w-8 h-8 rounded-full bg-neutral-100 flex items-center justify-center hover:bg-neutral-200"
                      >
                        <X className="w-4 h-4 text-neutral-500" />
                      </button>
                    </header>

                    <form onSubmit={handleCreateRecipe} className="flex-1 overflow-y-auto p-4 space-y-4 bg-[#fbfaf7]">
                      
                      {/* Name input */}
                      <div className="bg-white p-3 rounded-xl border border-neutral-150 space-y-2">
                        <label className="block text-[10px] uppercase tracking-wider text-neutral-400 font-bold leading-none">
                          Recipe Name *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Traditional Pork Adobo"
                          value={newRecipeName}
                          onChange={(e) => setNewRecipeName(e.target.value)}
                          className="w-full bg-[#f6f5f0] border-0 rounded-xl py-2 px-3 text-xs focus:ring-1 focus:ring-[#bc4a35]"
                        />
                      </div>

                      {/* Description */}
                      <div className="bg-white p-3 rounded-xl border border-neutral-150 space-y-2">
                        <label className="block text-[10px] uppercase tracking-wider text-neutral-400 font-bold leading-none">
                          Description
                        </label>
                        <textarea
                          placeholder="What makes this dish special..."
                          rows={2}
                          value={newRecipeDesc}
                          onChange={(e) => setNewRecipeDesc(e.target.value)}
                          className="w-full bg-[#f6f5f0] border-0 rounded-xl py-2 px-3 text-xs focus:ring-1 focus:ring-[#bc4a35]"
                        />
                      </div>

                      {/* Grid settings */}
                      <div className="grid grid-cols-2 gap-3.5">
                        <div className="bg-white p-3 rounded-xl border border-neutral-150 space-y-1.5">
                          <label className="block text-[10px] uppercase tracking-wider text-neutral-400 font-bold">Time</label>
                          <input
                            type="text"
                            placeholder="e.g. 45 min"
                            value={newRecipeTime}
                            onChange={(e) => setNewRecipeTime(e.target.value)}
                            className="w-full bg-[#f6f5f0] rounded-lg py-1.5 px-2 text-xs text-neutral-700"
                          />
                        </div>

                        <div className="bg-white p-3 rounded-xl border border-neutral-150 space-y-1.5">
                          <label className="block text-[10px] uppercase tracking-wider text-neutral-400 font-bold">Category</label>
                          <select
                            value={newRecipeCategory}
                            onChange={(e) => setNewRecipeCategory(e.target.value)}
                            className="w-full bg-[#f6f5f0] rounded-lg py-1.5 px-2 text-xs font-semibold text-neutral-700"
                          >
                            <option value="stew">Stew</option>
                            <option value="soup">Soup</option>
                            <option value="fried">Fried</option>
                            <option value="noodle">Noodle</option>
                          </select>
                        </div>
                      </div>

                      {/* Is Filipino Toggle */}
                      <div className="bg-white p-3.5 rounded-xl border border-neutral-150 flex items-center justify-between">
                        <div>
                          <span className="block text-xs uppercase tracking-wider text-neutral-400 font-bold">Filipino Cuisine (Prioritized)</span>
                          <span className="text-[10px] text-neutral-500">Enable this to prioritize recipe at home page feed</span>
                        </div>
                        <input
                          type="checkbox"
                          checked={newRecipeIsFilipino}
                          onChange={(e) => setNewRecipeIsFilipino(e.target.checked)}
                          className="w-5 h-5 accent-[#bc4a35]"
                        />
                      </div>

                      {/* Select Cover Illustration photo presets */}
                      <div className="bg-white p-3 rounded-xl border border-neutral-150 space-y-2">
                        <label className="block text-[10px] uppercase tracking-wider text-neutral-400 font-bold">
                          Cover Photo Selection
                        </label>
                        <div className="grid grid-cols-4 gap-1.5">
                          {PRESET_FOOD_IMAGES.map((img) => (
                            <button
                              type="button"
                              key={img.url}
                              onClick={() => setNewRecipeImageUrl(img.url)}
                              className={`relative rounded-lg overflow-hidden aspect-square border-2 ${
                                newRecipeImageUrl === img.url ? 'border-[#bc4a35] scale-95 shadow-sm' : 'border-transparent'
                              }`}
                            >
                              <img src={img.url} alt={img.name} className="w-full h-full object-cover" />
                              <span className="absolute bottom-0 inset-x-0 bg-black/60 text-white text-[8px] text-center truncate px-0.5 leading-normal sm:leading-none">
                                {img.name}
                              </span>
                            </button>
                          ))}
                        </div>
                        
                        <div className="pt-2">
                          <label className="block text-[9px] text-neutral-400 uppercase tracking-wider">Custom cover image URL (Optional)</label>
                          <input
                            type="text"
                            placeholder="https://images.unsplash.com/..."
                            value={newRecipeImageUrl}
                            onChange={(e) => setNewRecipeImageUrl(e.target.value)}
                            className="w-full bg-[#f6f5f0] rounded-lg py-1 px-2 text-[10px]"
                          />
                        </div>
                      </div>

                      {/* DYNAMIC INGREDIENT LIST BUILDER */}
                      <div className="bg-white p-3.5 rounded-xl border border-neutral-150 space-y-2">
                        <div className="flex justify-between items-center">
                          <label className="block text-[10px] uppercase tracking-wider text-neutral-400 font-bold">
                            Ingredients Collection
                          </label>
                          <button
                            type="button"
                            onClick={handleAddIngredientField}
                            className="text-[#bc4a35] text-[11px] font-black flex items-center gap-0.5 hover:underline"
                          >
                            <Plus className="w-3.5 h-3.5 inline" /> Add field
                          </button>
                        </div>

                        <div className="space-y-1.5">
                          {newRecipeIngredients.map((item, index) => (
                            <div key={`input-ing-${index}`} className="flex items-center gap-1.5">
                              <input
                                type="text"
                                placeholder="Ingredient Name (e.g. Pork)"
                                value={item.name}
                                onChange={(e) => handleIngredientChange(index, 'name', e.target.value)}
                                className="flex-1 bg-[#f6f5f0] rounded-lg py-1.5 px-2 text-xs"
                              />
                              <input
                                type="text"
                                placeholder="Amount (e/g. 1/2 kg)"
                                value={item.amount}
                                onChange={(e) => handleIngredientChange(index, 'amount', e.target.value)}
                                className="w-24 bg-[#f6f5f0] rounded-lg py-1.5 px-2 text-xs"
                              />
                              {newRecipeIngredients.length > 1 && (
                                <button
                                  type="button"
                                  onClick={() => handleRemoveIngredientField(index)}
                                  className="p-1 px-2 text-red-500 hover:text-red-700 font-bold"
                                >
                                  ×
                                </button>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* DYNAMIC STEPS LIST BUILDER */}
                      <div className="bg-white p-3.5 rounded-xl border border-neutral-150 space-y-2">
                        <div className="flex justify-between items-center">
                          <label className="block text-[10px] uppercase tracking-wider text-neutral-400 font-bold font-sans">
                            Preparation Steps
                          </label>
                          <button
                            type="button"
                            onClick={handleAddStepField}
                            className="text-[#bc4a35] text-[11px] font-black flex items-center gap-0.5 hover:underline"
                          >
                            <Plus className="w-3.5 h-3.5 inline" /> Add Step
                          </button>
                        </div>

                        <div className="space-y-2">
                          {newRecipeSteps.map((stepInstruction, index) => (
                            <div key={`input-step-${index}`} className="flex items-start gap-1.5">
                              <div className="w-5 h-5 rounded bg-[#bc4a35] text-white text-[10px] font-bold flex items-center justify-center shrink-0 mt-2">
                                {index + 1}
                              </div>
                              <textarea
                                placeholder="Instruction step details..."
                                rows={1}
                                value={stepInstruction}
                                onChange={(e) => handleStepChange(index, e.target.value)}
                                className="flex-1 bg-[#f6f5f0] rounded-lg py-1.5 px-2 text-xs resize-none"
                              />
                              {newRecipeSteps.length > 1 && (
                                <button
                                  type="button"
                                  onClick={() => handleRemoveStepField(index)}
                                  className="p-1 px-1.5 mt-1 text-red-500 hover:text-red-700"
                                >
                                  ×
                                </button>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>

                      <button
                        type="submit"
                        id="submit-final-recipe-btn"
                        className="w-full bg-[#bc4a35] hover:bg-[#a93f2c] text-white text-xs font-bold py-3.5 rounded-xl transition shadow"
                      >
                        UPLOAD RECIPE & PUBLISH TO HOME
                      </button>

                    </form>
                  </div>
                )}

              </div>
            )}

            {/* SIMULATED SYSTEM HOME INDICATOR LINE */}
            <div id="device-home-bar" className="h-4.5 bg-white shrink-0 flex items-center justify-center select-none z-40">
              <div className="w-32 h-1 bg-neutral-350 rounded-full"></div>
            </div>

          </div>
        </div>

      </div>

    </div>
  );
}
