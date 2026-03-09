from django.contrib import admin
from .models import *
# Register your models here.

class IncomeAdmin(admin.ModelAdmin):
    list_display=('id','description','amount','date')
    search_fields = ('description',)
    list_filter = ('date',)

class ExpenseAdmin(admin.ModelAdmin):
    list_display=('id','description','amount','date')
    search_fields = ('description',)
    list_filter = ('date',)

admin.site.register(Income,IncomeAdmin)
admin.site.register(Expense,ExpenseAdmin)