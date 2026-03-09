from rest_framework.generics import GenericAPIView
from django.http import JsonResponse
from django.http import HttpResponse
from .serializers import *
from .models import *



class BalanceAPIView(GenericAPIView):
    serializer_class=InputSerializer
    def get(self,request):
        income=Income.objects.all()
        Income_ser=IncomeSerializer(income,many=True)
        expense=Expense.objects.all()
        Expense_ser=ExpenseSerializer(expense,many=True)
        net_balance,tot_income,tot_expense = get_net_balance()
        Balance_ser= NetBalanceSerializer({'net_balance': net_balance})

        data={
            'tot_income':tot_income,
            'tot_expense':tot_expense,
            'incomes':Income_ser.data,
            'expense':Expense_ser.data,
            'Net-Balance':Balance_ser.data
        }
        return JsonResponse(data,safe=False)

    
    def post(self, request):
        # Determine if the post request is for an Income or Expense
        if 'amount' in request.data and 'types' in request.data:
            transaction_type = request.data.get('types')
            if transaction_type == 'income':
                serializer = IncomeSerializer(data=request.data)
            elif transaction_type == 'expense':
                serializer = ExpenseSerializer(data=request.data)
            else:
                return JsonResponse({'error': 'Invalid type provided.'})
            
            if serializer.is_valid():
                serializer.save()
                return JsonResponse(serializer.data)
            return JsonResponse(serializer.errors)
        
        return JsonResponse({'error': 'Invalid data.'})

    def put(self, request):
        id = request.data.get('id')
        transaction_type = request.data.get('types')

        if not id or not transaction_type:
            return JsonResponse({'error': 'Invalid data.'}, safe=False)

        if transaction_type == 'income':
            obj = Income.objects.filter(id=id).first()
            if obj:
                serializer = IncomeSerializer(obj, data=request.data)
            else:
                return JsonResponse({"error": "No Income Record Found"}, safe=False)

        elif transaction_type == 'expense':
            obj = Expense.objects.filter(id=id).first()
            if obj:
                serializer = ExpenseSerializer(obj, data=request.data)
            else:
                return JsonResponse({"error": "No Expense Record Found"}, safe=False)

        else:
            return JsonResponse({'error': 'Invalid type provided.'}, safe=False)

        if serializer.is_valid():
            serializer.save()
            return JsonResponse(serializer.data, safe=False)
        else:
            return JsonResponse(serializer.errors, safe=False)


class DeleteAPIView(GenericAPIView):
    def delete(self,request,id=None,types=None):
            if types == 'income':
                obj = Income.objects.filter(id=id).first()
                if obj:
                    obj.delete()
                    return JsonResponse({"msg":"Record Deleted Succesfully"},safe=False)
                else:
                    output={"error":"No Record Found"}
                return JsonResponse(output,safe=False)
           
            elif types== 'expense':
                obj = Expense.objects.filter(id=id).first()
                if obj:
                    obj.delete()
                    return JsonResponse({"msg":"Record Deleted Succesfully"},safe=False)
                else:
                    output={"error":"No Record Found"}
                return JsonResponse(output,safe=False)
            else:
                 return JsonResponse({'error': 'Invalid type provided.'})

            

 
